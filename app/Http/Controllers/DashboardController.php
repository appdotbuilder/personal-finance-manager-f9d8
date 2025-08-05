<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display the dashboard.
     */
    public function index(Request $request)
    {
        $user = $request->user();

        // Get recent transactions
        $recentTransactions = Transaction::with('category')
            ->where('user_id', $user->id)
            ->latest('transaction_date')
            ->limit(5)
            ->get();

        // Calculate totals
        $totalIncome = Transaction::where('user_id', $user->id)
            ->where('type', 'income')
            ->sum('amount');
            
        $totalExpenses = Transaction::where('user_id', $user->id)
            ->where('type', 'expense')
            ->sum('amount');

        $balance = $totalIncome - $totalExpenses;

        $transactionCount = Transaction::where('user_id', $user->id)->count();

        return Inertia::render('dashboard', [
            'recentTransactions' => $recentTransactions,
            'totalIncome' => $totalIncome,
            'totalExpenses' => $totalExpenses,
            'balance' => $balance,
            'transactionCount' => $transactionCount,
        ]);
    }
}