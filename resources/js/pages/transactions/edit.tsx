import React, { useState, useEffect } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
    Upload, 
    TrendingUp, 
    TrendingDown, 
    Calendar, 
    DollarSign,
    FileImage,
    X,
    ArrowLeft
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
    extracted_data: Record<string, unknown>;
    notes: string | null;
    transaction_category_id: number;
}

interface Props {
    transaction: Transaction;
    categories: TransactionCategory[];
    [key: string]: unknown;
}

export default function EditTransaction({ transaction, categories }: Props) {
    const [selectedType, setSelectedType] = useState<'income' | 'expense'>(transaction.type);
    const [filteredCategories, setFilteredCategories] = useState<TransactionCategory[]>([]);
    const [receiptPreview, setReceiptPreview] = useState<string | null>(
        transaction.receipt_image ? `/storage/${transaction.receipt_image}` : null
    );

    const { data, setData, post, processing, errors } = useForm({
        _method: 'PATCH',
        type: transaction.type,
        amount: transaction.amount,
        description: transaction.description,
        transaction_date: transaction.transaction_date,
        transaction_category_id: transaction.transaction_category_id.toString(),
        notes: transaction.notes || '',
        receipt_image: null as File | null,
        remove_receipt: false as boolean,
    });

    useEffect(() => {
        const filtered = categories.filter(category => 
            category.type === selectedType || category.type === 'both'
        );
        setFilteredCategories(filtered);
        
        // Reset category selection if current category is not valid for the new type
        if (data.transaction_category_id) {
            const isValidCategory = filtered.some(cat => cat.id.toString() === data.transaction_category_id);
            if (!isValidCategory) {
                setData('transaction_category_id', '');
            }
        }
    }, [selectedType, categories, data.transaction_category_id, setData]);

    const handleTypeChange = (type: 'income' | 'expense') => {
        setSelectedType(type);
        setData('type', type);
    };

    const handleReceiptUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('receipt_image', file);
            setData('remove_receipt', false);
            
            // Create preview
            const reader = new FileReader();
            reader.onload = (e) => {
                setReceiptPreview(e.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeReceipt = () => {
        setData('receipt_image', null);
        setData('remove_receipt', true as boolean);
        setReceiptPreview(null);
        
        // Reset file input
        const fileInput = document.getElementById('receipt_image') as HTMLInputElement;
        if (fileInput) {
            fileInput.value = '';
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('transactions.update', transaction.id));
    };

    return (
        <AppShell>
            <Head title={`Edit Transaction: ${transaction.description}`} />
            
            <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <div className="flex items-center gap-4 mb-2">
                            <button
                                onClick={() => router.get(route('transactions.show', transaction.id))}
                                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                            >
                                <ArrowLeft className="h-5 w-5" />
                            </button>
                            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                                ✏️ Edit Transaction
                            </h1>
                        </div>
                        <p className="text-gray-600">
                            Update your transaction details
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Transaction Type Selection */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Transaction Type</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => handleTypeChange('income')}
                                    className={`p-6 rounded-xl border-2 transition-all ${
                                        selectedType === 'income'
                                            ? 'border-green-500 bg-green-50 text-green-700'
                                            : 'border-gray-200 hover:border-green-200 hover:bg-green-50'
                                    }`}
                                >
                                    <div className="flex items-center justify-center mb-3">
                                        <div className={`p-3 rounded-full ${
                                            selectedType === 'income' ? 'bg-green-500' : 'bg-gray-300'
                                        }`}>
                                            <TrendingUp className="h-6 w-6 text-white" />
                                        </div>
                                    </div>
                                    <h3 className="font-semibold text-lg">📈 Income</h3>
                                    <p className="text-sm opacity-75 mt-1">
                                        Money coming in (salary, freelance, etc.)
                                    </p>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleTypeChange('expense')}
                                    className={`p-6 rounded-xl border-2 transition-all ${
                                        selectedType === 'expense'
                                            ? 'border-red-500 bg-red-50 text-red-700'
                                            : 'border-gray-200 hover:border-red-200 hover:bg-red-50'
                                    }`}
                                >
                                    <div className="flex items-center justify-center mb-3">
                                        <div className={`p-3 rounded-full ${
                                            selectedType === 'expense' ? 'bg-red-500' : 'bg-gray-300'
                                        }`}>
                                            <TrendingDown className="h-6 w-6 text-white" />
                                        </div>
                                    </div>
                                    <h3 className="font-semibold text-lg">📉 Expense</h3>
                                    <p className="text-sm opacity-75 mt-1">
                                        Money going out (bills, shopping, etc.)
                                    </p>
                                </button>
                            </div>
                            {errors.type && (
                                <Alert className="mt-4 border-red-200 bg-red-50">
                                    <AlertDescription className="text-red-600">
                                        {errors.type}
                                    </AlertDescription>
                                </Alert>
                            )}
                        </CardContent>
                    </Card>

                    {/* Transaction Details */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Transaction Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <Label htmlFor="amount" className="flex items-center gap-2">
                                        <DollarSign className="h-4 w-4" />
                                        Amount *
                                    </Label>
                                    <Input
                                        id="amount"
                                        type="number"
                                        step="0.01"
                                        min="0.01"
                                        placeholder="0.00"
                                        value={data.amount}
                                        onChange={(e) => setData('amount', e.target.value)}
                                        className={errors.amount ? 'border-red-300' : ''}
                                    />
                                    {errors.amount && (
                                        <p className="text-red-600 text-sm mt-1">{errors.amount}</p>
                                    )}
                                </div>

                                <div>
                                    <Label htmlFor="transaction_date" className="flex items-center gap-2">
                                        <Calendar className="h-4 w-4" />
                                        Date *
                                    </Label>
                                    <Input
                                        id="transaction_date"
                                        type="date"
                                        value={data.transaction_date}
                                        onChange={(e) => setData('transaction_date', e.target.value)}
                                        className={errors.transaction_date ? 'border-red-300' : ''}
                                    />
                                    {errors.transaction_date && (
                                        <p className="text-red-600 text-sm mt-1">{errors.transaction_date}</p>
                                    )}
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="description">Description *</Label>
                                <Input
                                    id="description"
                                    placeholder="e.g., Grocery shopping, Freelance payment, Gas bill"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    className={errors.description ? 'border-red-300' : ''}
                                />
                                {errors.description && (
                                    <p className="text-red-600 text-sm mt-1">{errors.description}</p>
                                )}
                            </div>

                            <div>
                                <Label htmlFor="transaction_category_id">Category *</Label>
                                <Select
                                    value={data.transaction_category_id}
                                    onValueChange={(value) => setData('transaction_category_id', value)}
                                >
                                    <SelectTrigger className={errors.transaction_category_id ? 'border-red-300' : ''}>
                                        <SelectValue placeholder="Select a category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {filteredCategories.map((category) => (
                                            <SelectItem key={category.id} value={category.id.toString()}>
                                                <div className="flex items-center gap-2">
                                                    <div 
                                                        className="w-3 h-3 rounded-full"
                                                        style={{ backgroundColor: category.color }}
                                                    />
                                                    {category.name}
                                                </div>
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.transaction_category_id && (
                                    <p className="text-red-600 text-sm mt-1">{errors.transaction_category_id}</p>
                                )}
                            </div>

                            <div>
                                <Label htmlFor="notes">Notes (Optional)</Label>
                                <Textarea
                                    id="notes"
                                    placeholder="Add any additional notes about this transaction..."
                                    value={data.notes}
                                    onChange={(e) => setData('notes', e.target.value)}
                                    className={errors.notes ? 'border-red-300' : ''}
                                />
                                {errors.notes && (
                                    <p className="text-red-600 text-sm mt-1">{errors.notes}</p>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Receipt Upload */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <FileImage className="h-5 w-5" />
                                Receipt Image (Optional)
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {!receiptPreview ? (
                                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-gray-400 transition-colors">
                                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                    <div className="space-y-2">
                                        <Label
                                            htmlFor="receipt_image"
                                            className="cursor-pointer text-blue-600 hover:text-blue-700 font-medium"
                                        >
                                            📱 Upload receipt image
                                        </Label>
                                        <p className="text-gray-500 text-sm">
                                            PNG, JPG, GIF up to 2MB
                                        </p>
                                        <p className="text-gray-400 text-xs">
                                            We'll try to extract date and amount automatically
                                        </p>
                                    </div>
                                    <Input
                                        id="receipt_image"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleReceiptUpload}
                                        className="hidden"
                                    />
                                </div>
                            ) : (
                                <div className="relative">
                                    <img
                                        src={receiptPreview}
                                        alt="Receipt preview"
                                        className="max-w-full max-h-64 mx-auto rounded-lg border"
                                    />
                                    <button
                                        type="button"
                                        onClick={removeReceipt}
                                        className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                    <p className="text-sm text-gray-600 text-center mt-2">
                                        📷 Receipt {data.receipt_image ? 'updated' : 'uploaded'} successfully
                                    </p>
                                </div>
                            )}
                            {errors.receipt_image && (
                                <Alert className="mt-4 border-red-200 bg-red-50">
                                    <AlertDescription className="text-red-600">
                                        {errors.receipt_image}
                                    </AlertDescription>
                                </Alert>
                            )}
                        </CardContent>
                    </Card>

                    {/* Form Actions */}
                    <div className="flex justify-end space-x-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => router.get(route('transactions.show', transaction.id))}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={processing}
                            className="flex items-center gap-2"
                        >
                            {processing ? (
                                <>
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                    Updating...
                                </>
                            ) : (
                                <>
                                    ✅ Update Transaction
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </div>
        </AppShell>
    );
}