<?php

namespace Database\Factories;

use App\Models\Transaction;
use App\Models\TransactionCategory;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Transaction>
 */
class TransactionFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<\App\Models\Transaction>
     */
    protected $model = Transaction::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $type = $this->faker->randomElement(['income', 'expense']);
        
        $descriptions = [
            'income' => [
                'Freelance Project Payment',
                'Salary Payment',
                'Investment Dividend',
                'Side Business Income',
                'Bonus Payment',
                'Tax Refund',
                'Gift Money',
            ],
            'expense' => [
                'Grocery Shopping',
                'Gas Station',
                'Restaurant Bill',
                'Coffee Shop',
                'Online Purchase',
                'Utility Bill',
                'Transportation',
                'Medical Appointment',
                'Movie Tickets',
                'Subscription Service',
            ],
        ];

        return [
            'user_id' => User::factory(),
            'transaction_category_id' => TransactionCategory::factory(),
            'type' => $type,
            'amount' => $type === 'income' 
                ? $this->faker->randomFloat(2, 100, 5000)
                : $this->faker->randomFloat(2, 5, 500),
            'description' => $this->faker->randomElement($descriptions[$type]),
            'transaction_date' => $this->faker->dateTimeBetween('-3 months', 'now')->format('Y-m-d'),
            'receipt_image' => null,
            'extracted_data' => null,
            'notes' => $this->faker->optional(0.3)->sentence(),
        ];
    }

    /**
     * Indicate that the transaction is an income.
     *
     * @return static
     */
    public function income(): static
    {
        return $this->state(fn (array $attributes) => [
            'type' => 'income',
            'amount' => $this->faker->randomFloat(2, 500, 10000),
        ]);
    }

    /**
     * Indicate that the transaction is an expense.
     *
     * @return static
     */
    public function expense(): static
    {
        return $this->state(fn (array $attributes) => [
            'type' => 'expense',
            'amount' => $this->faker->randomFloat(2, 5, 500),
        ]);
    }
}