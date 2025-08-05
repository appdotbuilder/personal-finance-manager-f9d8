import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
    Plus, 
    TrendingUp, 
    TrendingDown, 
    DollarSign, 
    Receipt,
    PieChart,
    Calendar,
    Eye
} from 'lucide-react';

interface Transaction {
    id: number;
    type: 'income' | 'expense';
    amount: string;
    description: string;
    transaction_date: string;
    category: {
        name: string;
        color: string;
    };
}

interface Props {
    recentTransactions?: Transaction[];
    totalIncome?: number;
    totalExpenses?: number;
    balance?: number;
    transactionCount?: number;
    [key: string]: unknown;
}

export default function Dashboard({ 
    recentTransactions = [], 
    totalIncome = 0, 
    totalExpenses = 0, 
    balance = 0,
    transactionCount = 0 
}: Props) {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <AppShell>
            <Head title="Dashboard" />
            
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                            📊 Financial Dashboard
                        </h1>
                        <p className="mt-2 text-gray-600">
                            Overview of your financial activity
                        </p>
                    </div>
                    <div className="mt-4 sm:mt-0 flex gap-3">
                        <Link href={route('transactions.create', { type: 'income' })}>
                            <Button variant="outline" className="flex items-center gap-2">
                                <TrendingUp className="h-4 w-4" />
                                Add Income
                            </Button>
                        </Link>
                        <Link href={route('transactions.create', { type: 'expense' })}>
                            <Button className="flex items-center gap-2">
                                <Plus className="h-4 w-4" />
                                Add Expense
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-green-600 font-medium mb-2">📈 Total Income</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {formatCurrency(totalIncome)}
                                    </p>
                                </div>
                                <div className="bg-green-500 p-3 rounded-full">
                                    <TrendingUp className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-red-600 font-medium mb-2">📉 Total Expenses</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {formatCurrency(totalExpenses)}
                                    </p>
                                </div>
                                <div className="bg-red-500 p-3 rounded-full">
                                    <TrendingDown className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className={`bg-gradient-to-br ${balance >= 0 ? 'from-blue-50 to-blue-100 border-blue-200' : 'from-orange-50 to-orange-100 border-orange-200'}`}>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className={`font-medium mb-2 ${balance >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
                                        💰 Net Balance
                                    </p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {formatCurrency(balance)}
                                    </p>
                                </div>
                                <div className={`p-3 rounded-full ${balance >= 0 ? 'bg-blue-500' : 'bg-orange-500'}`}>
                                    <DollarSign className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-purple-600 font-medium mb-2">🧾 Transactions</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {transactionCount}
                                    </p>
                                </div>
                                <div className="bg-purple-500 p-3 rounded-full">
                                    <Receipt className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Recent Transactions */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="flex items-center gap-2">
                                <Calendar className="h-5 w-5" />
                                Recent Transactions
                            </CardTitle>
                            <Link href={route('transactions.index')}>
                                <Button variant="outline" size="sm">
                                    <Eye className="h-4 w-4 mr-2" />
                                    View All
                                </Button>
                            </Link>
                        </CardHeader>
                        <CardContent>
                            {recentTransactions.length === 0 ? (
                                <div className="text-center py-8">
                                    <div className="text-gray-400 text-4xl mb-4">💸</div>
                                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                                        No transactions yet
                                    </h3>
                                    <p className="text-gray-500 mb-4">
                                        Start tracking your finances by adding your first transaction.
                                    </p>
                                    <Link href={route('transactions.create')}>
                                        <Button size="sm">
                                            <Plus className="h-4 w-4 mr-2" />
                                            Add Transaction
                                        </Button>
                                    </Link>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {recentTransactions.slice(0, 5).map((transaction) => (
                                        <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                            <div className="flex items-center space-x-3">
                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                                                    transaction.type === 'income' 
                                                        ? 'bg-green-100 text-green-600' 
                                                        : 'bg-red-100 text-red-600'
                                                }`}>
                                                    {transaction.type === 'income' ? '↗️' : '↘️'}
                                                </div>
                                                
                                                <div>
                                                    <h4 className="font-medium text-gray-900 text-sm">
                                                        {transaction.description}
                                                    </h4>
                                                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                                                        <span>{formatDate(transaction.transaction_date)}</span>
                                                        <span>•</span>
                                                        <span 
                                                            className="px-2 py-0.5 rounded-full text-xs"
                                                            style={{ 
                                                                backgroundColor: transaction.category.color + '20', 
                                                                color: transaction.category.color 
                                                            }}
                                                        >
                                                            {transaction.category.name}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <div className={`font-semibold text-sm ${
                                                transaction.type === 'income' 
                                                    ? 'text-green-600' 
                                                    : 'text-red-600'
                                            }`}>
                                                {transaction.type === 'income' ? '+' : '-'}
                                                ${parseFloat(transaction.amount).toFixed(2)}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Quick Actions */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <PieChart className="h-5 w-5" />
                                Quick Actions
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Link href={route('transactions.create', { type: 'income' })} className="block">
                                <div className="p-4 border border-green-200 rounded-lg hover:bg-green-50 transition-colors cursor-pointer">
                                    <div className="flex items-center space-x-3">
                                        <div className="bg-green-500 p-2 rounded-full">
                                            <TrendingUp className="h-5 w-5 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="font-medium text-gray-900">📈 Record Income</h3>
                                            <p className="text-sm text-gray-500">Add salary, freelance, or other income</p>
                                        </div>
                                    </div>
                                </div>
                            </Link>

                            <Link href={route('transactions.create', { type: 'expense' })} className="block">
                                <div className="p-4 border border-red-200 rounded-lg hover:bg-red-50 transition-colors cursor-pointer">
                                    <div className="flex items-center space-x-3">
                                        <div className="bg-red-500 p-2 rounded-full">
                                            <TrendingDown className="h-5 w-5 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="font-medium text-gray-900">📉 Record Expense</h3>
                                            <p className="text-sm text-gray-500">Track purchases, bills, and other expenses</p>
                                        </div>
                                    </div>
                                </div>
                            </Link>

                            <Link href={route('transactions.index')} className="block">
                                <div className="p-4 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer">
                                    <div className="flex items-center space-x-3">
                                        <div className="bg-blue-500 p-2 rounded-full">
                                            <Eye className="h-5 w-5 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="font-medium text-gray-900">👁️ View All Transactions</h3>
                                            <p className="text-sm text-gray-500">Browse and filter your transaction history</p>
                                        </div>
                                    </div>
                                </div>
                            </Link>

                            <Link href={route('transactions.create')} className="block">
                                <div className="p-4 border border-purple-200 rounded-lg hover:bg-purple-50 transition-colors cursor-pointer">
                                    <div className="flex items-center space-x-3">
                                        <div className="bg-purple-500 p-2 rounded-full">
                                            <Receipt className="h-5 w-5 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="font-medium text-gray-900">📱 Upload Receipt</h3>
                                            <p className="text-sm text-gray-500">Add transaction with automatic data extraction</p>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppShell>
    );
}