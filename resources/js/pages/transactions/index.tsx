import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
    Plus, 
    Filter, 
    Calendar, 
    Receipt, 
    TrendingUp, 
    TrendingDown,
    DollarSign,
    Eye,
    Edit,
    Trash2
} from 'lucide-react';

interface TransactionCategory {
    id: number;
    name: string;
    color: string;
    type: string;
}

interface Transaction {
    id: number;
    type: 'income' | 'expense';
    amount: string;
    description: string;
    transaction_date: string;
    receipt_image: string | null;
    notes: string | null;
    category: TransactionCategory;
    formatted_amount: string;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface TransactionsPagination {
    data: Transaction[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: PaginationLink[];
}

interface Props {
    transactions: TransactionsPagination;
    categories: TransactionCategory[];
    filters: {
        type?: string;
        category?: string;
        date_from?: string;
        date_to?: string;
    };
    totals: {
        income: number;
        expenses: number;
        balance: number;
    };
    [key: string]: unknown;
}

export default function TransactionsIndex({ 
    transactions, 
    categories, 
    filters = {}, 
    totals 
}: Props) {
    const [localFilters, setLocalFilters] = useState(filters);

    const handleFilterChange = (key: string, value: string) => {
        const newFilters = { ...localFilters, [key]: value };
        setLocalFilters(newFilters);
        
        router.get(route('transactions.index'), newFilters, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const clearFilters = () => {
        setLocalFilters({});
        router.get(route('transactions.index'));
    };

    const deleteTransaction = (transaction: Transaction) => {
        if (confirm('Are you sure you want to delete this transaction?')) {
            router.delete(route('transactions.destroy', transaction.id), {
                preserveScroll: true,
            });
        }
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <AppShell>
            <Head title="Transactions" />
            
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                            💰 All Transactions
                        </h1>
                        <p className="mt-2 text-gray-600">
                            Manage and track all your financial transactions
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
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-green-600 font-medium mb-2">📈 Total Income</p>
                                    <p className="text-3xl font-bold text-gray-900">
                                        {formatCurrency(totals.income)}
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
                                    <p className="text-3xl font-bold text-gray-900">
                                        {formatCurrency(totals.expenses)}
                                    </p>
                                </div>
                                <div className="bg-red-500 p-3 rounded-full">
                                    <TrendingDown className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className={`bg-gradient-to-br ${totals.balance >= 0 ? 'from-blue-50 to-blue-100 border-blue-200' : 'from-orange-50 to-orange-100 border-orange-200'}`}>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className={`font-medium mb-2 ${totals.balance >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
                                        💰 Net Balance
                                    </p>
                                    <p className="text-3xl font-bold text-gray-900">
                                        {formatCurrency(totals.balance)}
                                    </p>
                                </div>
                                <div className={`p-3 rounded-full ${totals.balance >= 0 ? 'bg-blue-500' : 'bg-orange-500'}`}>
                                    <DollarSign className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Filters */}
                <Card className="mb-8">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Filter className="h-5 w-5" />
                            Filters
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Type
                                </label>
                                <Select
                                    value={localFilters.type || ''}
                                    onValueChange={(value) => handleFilterChange('type', value)}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="All types" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="">All types</SelectItem>
                                        <SelectItem value="income">Income</SelectItem>
                                        <SelectItem value="expense">Expense</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Category
                                </label>
                                <Select
                                    value={localFilters.category || ''}
                                    onValueChange={(value) => handleFilterChange('category', value)}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="All categories" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="">All categories</SelectItem>
                                        {categories.map((category) => (
                                            <SelectItem key={category.id} value={category.id.toString()}>
                                                {category.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Date From
                                </label>
                                <Input
                                    type="date"
                                    value={localFilters.date_from || ''}
                                    onChange={(e) => handleFilterChange('date_from', e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Date To
                                </label>
                                <Input
                                    type="date"
                                    value={localFilters.date_to || ''}
                                    onChange={(e) => handleFilterChange('date_to', e.target.value)}
                                />
                            </div>

                            <div className="flex items-end">
                                <Button
                                    variant="outline"
                                    onClick={clearFilters}
                                    className="w-full"
                                >
                                    Clear Filters
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Transactions List */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>
                                Recent Transactions ({transactions.total})
                            </CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        {transactions.data.length === 0 ? (
                            <div className="text-center py-12">
                                <div className="text-gray-400 text-6xl mb-4">📊</div>
                                <h3 className="text-lg font-medium text-gray-900 mb-2">
                                    No transactions found
                                </h3>
                                <p className="text-gray-500 mb-6">
                                    Start by adding your first transaction to track your finances.
                                </p>
                                <Link href={route('transactions.create')}>
                                    <Button>
                                        <Plus className="h-4 w-4 mr-2" />
                                        Add Transaction
                                    </Button>
                                </Link>
                            </div>
                        ) : (
                            <div className="divide-y divide-gray-200">
                                {transactions.data.map((transaction) => (
                                    <div key={transaction.id} className="p-6 hover:bg-gray-50 transition-colors">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-4">
                                                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                                                    transaction.type === 'income' 
                                                        ? 'bg-green-100 text-green-600' 
                                                        : 'bg-red-100 text-red-600'
                                                }`}>
                                                    {transaction.type === 'income' ? (
                                                        <TrendingUp className="h-6 w-6" />
                                                    ) : (
                                                        <TrendingDown className="h-6 w-6" />
                                                    )}
                                                </div>
                                                
                                                <div className="flex-1">
                                                    <h3 className="font-medium text-gray-900">
                                                        {transaction.description}
                                                    </h3>
                                                    <div className="flex items-center space-x-4 mt-1">
                                                        <span className="text-sm text-gray-500 flex items-center gap-1">
                                                            <Calendar className="h-4 w-4" />
                                                            {formatDate(transaction.transaction_date)}
                                                        </span>
                                                        
                                                        <Badge 
                                                            variant="secondary"
                                                            style={{ backgroundColor: transaction.category.color + '20', color: transaction.category.color }}
                                                        >
                                                            {transaction.category.name}
                                                        </Badge>
                                                        
                                                        {transaction.receipt_image && (
                                                            <span className="text-sm text-gray-500 flex items-center gap-1">
                                                                <Receipt className="h-4 w-4" />
                                                                Receipt
                                                            </span>
                                                        )}
                                                        
                                                        {transaction.notes && (
                                                            <span className="text-sm text-gray-500">
                                                                📝 Notes
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <div className="flex items-center space-x-4">
                                                <div className={`text-xl font-bold ${
                                                    transaction.type === 'income' 
                                                        ? 'text-green-600' 
                                                        : 'text-red-600'
                                                }`}>
                                                    {transaction.type === 'income' ? '+' : '-'}
                                                    {formatCurrency(parseFloat(transaction.amount))}
                                                </div>
                                                
                                                <div className="flex items-center space-x-2">
                                                    <Link href={route('transactions.show', transaction.id)}>
                                                        <Button variant="ghost" size="sm">
                                                            <Eye className="h-4 w-4" />
                                                        </Button>
                                                    </Link>
                                                    
                                                    <Link href={route('transactions.edit', transaction.id)}>
                                                        <Button variant="ghost" size="sm">
                                                            <Edit className="h-4 w-4" />
                                                        </Button>
                                                    </Link>
                                                    
                                                    <Button 
                                                        variant="ghost" 
                                                        size="sm"
                                                        onClick={() => deleteTransaction(transaction)}
                                                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Pagination */}
                {transactions.last_page > 1 && (
                    <div className="mt-8 flex justify-center">
                        <div className="flex items-center space-x-2">
                            {transactions.links.map((link, index) => (
                                <button
                                    key={index}
                                    onClick={() => link.url && router.get(link.url)}
                                    disabled={!link.url}
                                    className={`px-3 py-2 text-sm rounded-md ${
                                        link.active
                                            ? 'bg-blue-600 text-white'
                                            : link.url
                                            ? 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </AppShell>
    );
}