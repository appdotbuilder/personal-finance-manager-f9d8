<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTransactionRequest;
use App\Http\Requests\UpdateTransactionRequest;
use App\Models\Transaction;
use App\Models\TransactionCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class TransactionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Transaction::with('category')
            ->where('user_id', $request->user()->id)
            ->latest('transaction_date');

        // Filter by type if specified
        if ($request->has('type') && in_array($request->type, ['income', 'expense'])) {
            $query->where('type', $request->type);
        }

        // Filter by category if specified
        if ($request->has('category') && $request->category) {
            $query->where('transaction_category_id', $request->category);
        }

        // Filter by date range if specified
        if ($request->has('date_from') && $request->date_from) {
            $query->whereDate('transaction_date', '>=', $request->date_from);
        }
        
        if ($request->has('date_to') && $request->date_to) {
            $query->whereDate('transaction_date', '<=', $request->date_to);
        }

        $transactions = $query->paginate(15);
        
        // Get categories for filter dropdown
        $categories = TransactionCategory::orderBy('name')->get();

        // Calculate totals
        $totalIncome = Transaction::where('user_id', $request->user()->id)
            ->where('type', 'income')
            ->sum('amount');
            
        $totalExpenses = Transaction::where('user_id', $request->user()->id)
            ->where('type', 'expense')
            ->sum('amount');

        return Inertia::render('transactions/index', [
            'transactions' => $transactions,
            'categories' => $categories,
            'filters' => $request->only(['type', 'category', 'date_from', 'date_to']),
            'totals' => [
                'income' => $totalIncome,
                'expenses' => $totalExpenses,
                'balance' => $totalIncome - $totalExpenses,
            ],
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        $type = $request->get('type', 'expense');
        $categories = TransactionCategory::forType($type)->orderBy('name')->get();

        return Inertia::render('transactions/create', [
            'categories' => $categories,
            'defaultType' => $type,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreTransactionRequest $request)
    {
        $data = $request->validated();
        $data['user_id'] = $request->user()->id;

        // Handle receipt image upload
        if ($request->hasFile('receipt_image')) {
            $path = $request->file('receipt_image')->store('receipts', 'public');
            $data['receipt_image'] = $path;
            
            // Mock extracted data - in reality this would use OCR/AI services
            $data['extracted_data'] = [
                'extracted_date' => now()->format('Y-m-d'),
                'extracted_amount' => null,
                'merchant_name' => null,
                'confidence_score' => 0.0,
                'extraction_method' => 'mock',
            ];
        }

        $transaction = Transaction::create($data);

        return redirect()->route('transactions.show', $transaction)
            ->with('success', 'Transaction added successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Transaction $transaction)
    {
        // Ensure user can only view their own transactions
        if ($transaction->user_id !== auth()->id()) {
            abort(403);
        }

        $transaction->load('category');

        return Inertia::render('transactions/show', [
            'transaction' => $transaction,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Transaction $transaction)
    {
        // Ensure user can only edit their own transactions
        if ($transaction->user_id !== auth()->id()) {
            abort(403);
        }

        $categories = TransactionCategory::forType($transaction->type)->orderBy('name')->get();

        return Inertia::render('transactions/edit', [
            'transaction' => $transaction,
            'categories' => $categories,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateTransactionRequest $request, Transaction $transaction)
    {
        $data = $request->validated();

        // Handle receipt image upload
        if ($request->hasFile('receipt_image')) {
            // Delete old receipt if exists
            if ($transaction->receipt_image) {
                Storage::disk('public')->delete($transaction->receipt_image);
            }
            
            $path = $request->file('receipt_image')->store('receipts', 'public');
            $data['receipt_image'] = $path;
            
            // Mock extracted data - in reality this would use OCR/AI services
            $data['extracted_data'] = [
                'extracted_date' => now()->format('Y-m-d'),
                'extracted_amount' => null,
                'merchant_name' => null,
                'confidence_score' => 0.0,
                'extraction_method' => 'mock',
            ];
        }

        // Handle receipt removal
        if ($request->boolean('remove_receipt') && $transaction->receipt_image) {
            Storage::disk('public')->delete($transaction->receipt_image);
            $data['receipt_image'] = null;
            $data['extracted_data'] = null;
        }

        $transaction->update($data);

        return redirect()->route('transactions.show', $transaction)
            ->with('success', 'Transaction updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Transaction $transaction)
    {
        // Ensure user can only delete their own transactions
        if ($transaction->user_id !== auth()->id()) {
            abort(403);
        }

        // Delete receipt image if exists
        if ($transaction->receipt_image) {
            Storage::disk('public')->delete($transaction->receipt_image);
        }

        $transaction->delete();

        return redirect()->route('transactions.index')
            ->with('success', 'Transaction deleted successfully.');
    }


}