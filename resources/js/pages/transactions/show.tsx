import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
    ArrowLeft, 
    Edit, 
    Trash2, 
    Calendar, 
    Tag, 
    FileText,
    Receipt,
    TrendingUp,
    TrendingDown
} from 'lucide-react';

interface TransactionCategory {
    id: number;
    name: string;
    color: string;
    type: string;
}

interface ExtractedData {
    extracted_date?: string;
    extracted_amount?: string;
    merchant_name?: string;
    confidence_score?: number;
    extraction_method?: string;
}

interface Transaction {
    id: number;
    type: 'income' | 'expense';
    amount: string;
    description: string;
    transaction_date: string;
    receipt_image: string | null;
    extracted_data: ExtractedData | null;
    notes: string | null;
    category: TransactionCategory;
    created_at: string;
    updated_at: string;
}

interface Props {
    transaction: Transaction;
    [key: string]: unknown;
}

export default function ShowTransaction({ transaction }: Props) {
    const formatCurrency = (amount: string) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(parseFloat(amount));
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const formatDateTime = (dateString: string) => {
        return new Date(dateString).toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
        });
    };

    const deleteTransaction = () => {
        if (confirm('Are you sure you want to delete this transaction? This action cannot be undone.')) {
            router.delete(route('transactions.destroy', transaction.id));
        }
    };

    return (
        <AppShell>
            <Head title={`Transaction: ${transaction.description}`} />
            
            <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => router.get(route('transactions.index'))}
                            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </button>
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                                {transaction.type === 'income' ? '📈' : '📉'} Transaction Details
                            </h1>
                            <p className="text-gray-600">
                                {transaction.description}
                            </p>
                        </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                        <Link href={route('transactions.edit', transaction.id)}>
                            <Button variant="outline" className="flex items-center gap-2">
                                <Edit className="h-4 w-4" />
                                Edit
                            </Button>
                        </Link>
                        <Button 
                            variant="outline" 
                            onClick={deleteTransaction}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                        >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Details */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Amount and Type */}
                        <Card>
                            <CardContent className="p-8">
                                <div className="text-center">
                                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                                        transaction.type === 'income' 
                                            ? 'bg-green-100 text-green-600' 
                                            : 'bg-red-100 text-red-600'
                                    }`}>
                                        {transaction.type === 'income' ? (
                                            <TrendingUp className="h-8 w-8" />
                                        ) : (
                                            <TrendingDown className="h-8 w-8" />
                                        )}
                                    </div>
                                    
                                    <div className={`text-4xl font-bold mb-2 ${
                                        transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                        {transaction.type === 'income' ? '+' : '-'}
                                        {formatCurrency(transaction.amount)}
                                    </div>
                                    
                                    <Badge 
                                        variant="secondary" 
                                        className={`text-sm px-3 py-1 ${
                                            transaction.type === 'income' 
                                                ? 'bg-green-100 text-green-700' 
                                                : 'bg-red-100 text-red-700'
                                        }`}
                                    >
                                        {transaction.type === 'income' ? '📈 Income' : '📉 Expense'}
                                    </Badge>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Transaction Information */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Transaction Information</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex-shrink-0">
                                            <Calendar className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">Date</p>
                                            <p className="text-sm text-gray-500">{formatDate(transaction.transaction_date)}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-3">
                                        <div className="flex-shrink-0">
                                            <Tag className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">Category</p>
                                            <div className="flex items-center gap-2 mt-1">
                                                <div 
                                                    className="w-3 h-3 rounded-full"
                                                    style={{ backgroundColor: transaction.category.color }}
                                                />
                                                <Badge 
                                                    variant="secondary"
                                                    style={{ backgroundColor: transaction.category.color + '20', color: transaction.category.color }}
                                                >
                                                    {transaction.category.name}
                                                </Badge>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-3">
                                    <div className="flex-shrink-0 mt-1">
                                        <FileText className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-gray-900 mb-1">Description</p>
                                        <p className="text-gray-700">{transaction.description}</p>
                                    </div>
                                </div>

                                {transaction.notes && (
                                    <div className="flex items-start space-x-3">
                                        <div className="flex-shrink-0 mt-1">
                                            <FileText className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-gray-900 mb-1">Notes</p>
                                            <p className="text-gray-700 whitespace-pre-wrap">{transaction.notes}</p>
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Receipt Information */}
                        {transaction.receipt_image && (
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Receipt className="h-5 w-5" />
                                        Receipt Image
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <div className="border rounded-lg overflow-hidden">
                                            <img
                                                src={`/storage/${transaction.receipt_image}`}
                                                alt="Receipt"
                                                className="w-full max-h-96 object-contain bg-gray-50"
                                            />
                                        </div>
                                        
                                        <div className="flex justify-center">
                                            <a
                                                href={`/storage/${transaction.receipt_image}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                                            >
                                                🔍 View full size
                                            </a>
                                        </div>
                                        
                                        {transaction.extracted_data && (
                                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                                <h4 className="font-medium text-blue-900 mb-2">🤖 Extracted Data</h4>
                                                <div className="text-sm text-blue-700 space-y-1">
                                                    {transaction.extracted_data.extracted_date && (
                                                        <p>Date: {transaction.extracted_data.extracted_date}</p>
                                                    )}
                                                    {transaction.extracted_data.extracted_amount && (
                                                        <p>Amount: ${transaction.extracted_data.extracted_amount}</p>
                                                    )}
                                                    {transaction.extracted_data.merchant_name && (
                                                        <p>Merchant: {transaction.extracted_data.merchant_name}</p>
                                                    )}
                                                    <p className="text-xs text-blue-600">
                                                        Confidence: {((transaction.extracted_data.confidence_score || 0) * 100).toFixed(0)}%
                                                    </p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Quick Actions */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Quick Actions</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <Link href={route('transactions.edit', transaction.id)} className="block">
                                    <Button variant="outline" className="w-full justify-start">
                                        <Edit className="h-4 w-4 mr-2" />
                                        Edit Transaction
                                    </Button>
                                </Link>
                                
                                <Link 
                                    href={route('transactions.create', { type: transaction.type })} 
                                    className="block"
                                >
                                    <Button variant="outline" className="w-full justify-start">
                                        {transaction.type === 'income' ? (
                                            <>
                                                <TrendingUp className="h-4 w-4 mr-2" />
                                                Add Similar Income
                                            </>
                                        ) : (
                                            <>
                                                <TrendingDown className="h-4 w-4 mr-2" />
                                                Add Similar Expense
                                            </>
                                        )}
                                    </Button>
                                </Link>
                                
                                <Button 
                                    variant="outline" 
                                    onClick={deleteTransaction}
                                    className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                                >
                                    <Trash2 className="h-4 w-4 mr-2" />
                                    Delete Transaction
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Transaction Metadata */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Metadata</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3 text-sm">
                                <div>
                                    <p className="font-medium text-gray-900">Created</p>
                                    <p className="text-gray-500">{formatDateTime(transaction.created_at)}</p>
                                </div>
                                
                                <div>
                                    <p className="font-medium text-gray-900">Last Updated</p>
                                    <p className="text-gray-500">{formatDateTime(transaction.updated_at)}</p>
                                </div>
                                
                                <div>
                                    <p className="font-medium text-gray-900">Transaction ID</p>
                                    <p className="text-gray-500 font-mono">#{transaction.id}</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}