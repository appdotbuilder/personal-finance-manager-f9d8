<?php

namespace Tests\Feature;

use App\Models\Transaction;
use App\Models\TransactionCategory;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class TransactionTest extends TestCase
{
    use RefreshDatabase, WithFaker;

    protected User $user;
    protected TransactionCategory $category;

    protected function setUp(): void
    {
        parent::setUp();
        
        $this->user = User::factory()->create();
        $this->category = TransactionCategory::factory()->create();
        
        Storage::fake('public');
    }

    public function test_user_can_view_transactions_index()
    {
        Transaction::factory()
            ->for($this->user)
            ->for($this->category, 'category')
            ->count(3)
            ->create();

        $response = $this->actingAs($this->user)
            ->get(route('transactions.index'));

        $response->assertOk();
        $response->assertInertia(fn ($page) => 
            $page->component('transactions/index')
                ->has('transactions.data', 3)
                ->has('categories')
                ->has('totals')
        );
    }

    public function test_user_can_create_transaction()
    {
        $response = $this->actingAs($this->user)
            ->get(route('transactions.create'));

        $response->assertOk();
        $response->assertInertia(fn ($page) => 
            $page->component('transactions/create')
                ->has('categories')
                ->has('defaultType')
        );
    }

    public function test_user_can_store_transaction()
    {
        $transactionData = [
            'type' => 'expense',
            'amount' => '25.50',
            'description' => 'Lunch at restaurant',
            'transaction_date' => now()->format('Y-m-d'),
            'transaction_category_id' => $this->category->id,
            'notes' => 'Great food!',
        ];

        $response = $this->actingAs($this->user)
            ->post(route('transactions.store'), $transactionData);

        $response->assertRedirect();
        
        $this->assertDatabaseHas('transactions', [
            'user_id' => $this->user->id,
            'type' => 'expense',
            'amount' => '25.50',
            'description' => 'Lunch at restaurant',
        ]);
    }

    public function test_user_can_store_transaction_with_receipt()
    {
        $file = UploadedFile::fake()->image('receipt.jpg');

        $transactionData = [
            'type' => 'expense',
            'amount' => '25.50',
            'description' => 'Lunch at restaurant',
            'transaction_date' => now()->format('Y-m-d'),
            'transaction_category_id' => $this->category->id,
            'receipt_image' => $file,
        ];

        $response = $this->actingAs($this->user)
            ->post(route('transactions.store'), $transactionData);

        $response->assertRedirect();
        
        $transaction = Transaction::where('user_id', $this->user->id)->first();
        $this->assertNotNull($transaction->receipt_image);
        
        Storage::disk('public')->assertExists($transaction->receipt_image);
    }

    public function test_user_can_view_transaction()
    {
        $transaction = Transaction::factory()
            ->for($this->user)
            ->for($this->category, 'category')
            ->create();

        $response = $this->actingAs($this->user)
            ->get(route('transactions.show', $transaction));

        $response->assertOk();
        $response->assertInertia(fn ($page) => 
            $page->component('transactions/show')
                ->has('transaction')
        );
    }

    public function test_user_cannot_view_other_users_transaction()
    {
        $otherUser = User::factory()->create();
        $transaction = Transaction::factory()
            ->for($otherUser)
            ->for($this->category, 'category')
            ->create();

        $response = $this->actingAs($this->user)
            ->get(route('transactions.show', $transaction));

        $response->assertForbidden();
    }

    public function test_user_can_update_transaction()
    {
        $transaction = Transaction::factory()
            ->for($this->user)
            ->for($this->category, 'category')
            ->create();

        $updateData = [
            '_method' => 'PATCH',
            'type' => 'income',
            'amount' => '100.00',
            'description' => 'Updated description',
            'transaction_date' => now()->format('Y-m-d'),
            'transaction_category_id' => $this->category->id,
        ];

        $response = $this->actingAs($this->user)
            ->post(route('transactions.update', $transaction), $updateData);

        $response->assertRedirect();
        
        $transaction->refresh();
        $this->assertEquals('income', $transaction->type);
        $this->assertEquals('100.00', $transaction->amount);
        $this->assertEquals('Updated description', $transaction->description);
    }

    public function test_user_can_delete_transaction()
    {
        $transaction = Transaction::factory()
            ->for($this->user)
            ->for($this->category, 'category')
            ->create();

        $response = $this->actingAs($this->user)
            ->delete(route('transactions.destroy', $transaction));

        $response->assertRedirect();
        $this->assertDatabaseMissing('transactions', ['id' => $transaction->id]);
    }

    public function test_transaction_validation_rules()
    {
        $response = $this->actingAs($this->user)
            ->post(route('transactions.store'), []);

        $response->assertSessionHasErrors([
            'type',
            'amount',
            'description',
            'transaction_date',
            'transaction_category_id',
        ]);
    }

    public function test_user_can_filter_transactions()
    {
        // Create income and expense transactions
        Transaction::factory()
            ->for($this->user)
            ->for($this->category, 'category')
            ->income()
            ->count(2)
            ->create();

        Transaction::factory()
            ->for($this->user)
            ->for($this->category, 'category')
            ->expense()
            ->count(3)
            ->create();

        // Filter by income
        $response = $this->actingAs($this->user)
            ->get(route('transactions.index', ['type' => 'income']));

        $response->assertOk();
        $response->assertInertia(fn ($page) => 
            $page->has('transactions.data', 2)
        );

        // Filter by expense
        $response = $this->actingAs($this->user)
            ->get(route('transactions.index', ['type' => 'expense']));

        $response->assertOk();
        $response->assertInertia(fn ($page) => 
            $page->has('transactions.data', 3)
        );
    }
}