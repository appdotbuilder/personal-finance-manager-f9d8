import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { 
    CreditCard, 
    Receipt, 
    PieChart, 
    TrendingUp, 
    Tag,
    DollarSign,
    BarChart3
} from 'lucide-react';

interface Props {
    auth: {
        user?: {
            id: number;
            name: string;
            email: string;
        };
    };
    [key: string]: unknown;
}

export default function Welcome({ auth }: Props) {

    return (
        <>
            <Head title="Personal Finance Manager" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
                {/* Header */}
                <header className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-green-600/5"></div>
                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center py-6">
                            <div className="flex items-center space-x-2">
                                <DollarSign className="h-8 w-8 text-green-600" />
                                <span className="text-2xl font-bold text-gray-900">FinanceTracker</span>
                            </div>
                            
                            <nav className="flex items-center space-x-4">
                                {auth.user ? (
                                    <div className="flex items-center space-x-4">
                                        <span className="text-gray-700">Welcome, {auth.user.name}!</span>
                                        <Link href="/dashboard">
                                            <Button>Dashboard</Button>
                                        </Link>
                                        <Link href="/transactions">
                                            <Button variant="outline">View Transactions</Button>
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="flex items-center space-x-4">
                                        <Link href="/login">
                                            <Button variant="outline">Login</Button>
                                        </Link>
                                        <Link href="/register">
                                            <Button>Get Started</Button>
                                        </Link>
                                    </div>
                                )}
                            </nav>
                        </div>
                    </div>
                </header>

                <main>
                    {/* Hero Section */}
                    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
                        <div className="max-w-4xl mx-auto text-center">
                            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                                💰 Take Control of Your 
                                <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent"> Finances</span>
                            </h1>
                            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                                Track income, manage expenses, upload receipts with smart data extraction, 
                                and categorize transactions all in one beautiful, intuitive interface.
                            </p>
                            
                            {!auth.user && (
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <Link href="/register">
                                        <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-4">
                                            Start Tracking Today 🚀
                                        </Button>
                                    </Link>
                                    <Link href="/login">
                                        <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 py-4">
                                            Already have an account?
                                        </Button>
                                    </Link>
                                </div>
                            )}

                            {auth.user && (
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <Link href="/transactions/create">
                                        <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-4">
                                            Add Transaction ➕
                                        </Button>
                                    </Link>
                                    <Link href="/transactions">
                                        <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 py-4">
                                            View All Transactions 📊
                                        </Button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Key Features */}
                    <section className="py-20 bg-white">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="text-center mb-16">
                                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                                    ✨ Everything You Need to Manage Money
                                </h2>
                                <p className="text-xl text-gray-600">
                                    Powerful features designed to make financial tracking effortless
                                </p>
                            </div>

                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl border border-green-200">
                                    <div className="bg-green-600 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                                        <CreditCard className="h-6 w-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                        💸 Income & Expense Tracking
                                    </h3>
                                    <p className="text-gray-600">
                                        Easily record all your financial transactions with amounts, dates, and detailed descriptions.
                                    </p>
                                </div>

                                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl border border-blue-200">
                                    <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                                        <Receipt className="h-6 w-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                        📄 Smart Receipt Upload
                                    </h3>
                                    <p className="text-gray-600">
                                        Upload receipt images and let our system automatically extract dates and amounts for you.
                                    </p>
                                </div>

                                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl border border-purple-200">
                                    <div className="bg-purple-600 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                                        <Tag className="h-6 w-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                        🏷️ Smart Categorization
                                    </h3>
                                    <p className="text-gray-600">
                                        Organize transactions with pre-built categories or create your own custom ones.
                                    </p>
                                </div>

                                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-2xl border border-orange-200">
                                    <div className="bg-orange-600 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                                        <BarChart3 className="h-6 w-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                        📈 Financial Overview
                                    </h3>
                                    <p className="text-gray-600">
                                        Get instant insights into your spending patterns and financial health at a glance.
                                    </p>
                                </div>

                                <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-8 rounded-2xl border border-teal-200">
                                    <div className="bg-teal-600 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                                        <PieChart className="h-6 w-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                        🔍 Advanced Filtering
                                    </h3>
                                    <p className="text-gray-600">
                                        Filter transactions by date range, category, type, or amount to find exactly what you need.
                                    </p>
                                </div>

                                <div className="bg-gradient-to-br from-rose-50 to-rose-100 p-8 rounded-2xl border border-rose-200">
                                    <div className="bg-rose-600 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                                        <TrendingUp className="h-6 w-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                        💡 Balance Tracking
                                    </h3>
                                    <p className="text-gray-600">
                                        Monitor your overall financial balance with real-time income vs. expense calculations.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Demo Preview */}
                    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
                        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="text-center mb-16">
                                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                                    🎯 See It In Action
                                </h2>
                                <p className="text-xl text-gray-600">
                                    Clean, modern interface designed for effortless financial management
                                </p>
                            </div>

                            <div className="bg-white rounded-3xl shadow-2xl p-8 border">
                                <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-8 text-white mb-8">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="text-2xl font-bold mb-2">💰 Financial Summary</h3>
                                            <p className="text-green-100">Your money at a glance</p>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-3xl font-bold">$2,547.89</div>
                                            <div className="text-green-100">Current Balance</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-3 gap-6 mb-8">
                                    <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                                        <div className="text-green-600 font-semibold mb-2">📈 Total Income</div>
                                        <div className="text-2xl font-bold text-gray-900">$5,240.00</div>
                                    </div>
                                    
                                    <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                                        <div className="text-red-600 font-semibold mb-2">📉 Total Expenses</div>
                                        <div className="text-2xl font-bold text-gray-900">$2,692.11</div>
                                    </div>
                                    
                                    <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                                        <div className="text-blue-600 font-semibold mb-2">🏷️ Categories</div>
                                        <div className="text-2xl font-bold text-gray-900">14 Active</div>
                                    </div>
                                </div>

                                <div className="border-t pt-8">
                                    <h4 className="text-lg font-semibold text-gray-900 mb-4">🔥 Recent Transactions</h4>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                                    <span className="text-green-600 font-semibold">💼</span>
                                                </div>
                                                <div>
                                                    <div className="font-medium text-gray-900">Freelance Payment</div>
                                                    <div className="text-sm text-gray-500">Today • Salary</div>
                                                </div>
                                            </div>
                                            <div className="text-green-600 font-semibold">+$1,200.00</div>
                                        </div>
                                        
                                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                                                    <span className="text-red-600 font-semibold">🍕</span>
                                                </div>
                                                <div>
                                                    <div className="font-medium text-gray-900">Lunch at Tony's Pizza</div>
                                                    <div className="text-sm text-gray-500">Yesterday • Food & Dining</div>
                                                </div>
                                            </div>
                                            <div className="text-red-600 font-semibold">-$24.50</div>
                                        </div>
                                        
                                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                                    <span className="text-blue-600 font-semibold">⛽</span>
                                                </div>
                                                <div>
                                                    <div className="font-medium text-gray-900">Gas Station</div>
                                                    <div className="text-sm text-gray-500">2 days ago • Transportation</div>
                                                </div>
                                            </div>
                                            <div className="text-red-600 font-semibold">-$45.20</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* CTA Section */}
                    <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
                        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                                🚀 Ready to Master Your Money?
                            </h2>
                            <p className="text-xl text-blue-100 mb-8">
                                Join thousands of users who have taken control of their finances with our powerful, 
                                easy-to-use tracking system.
                            </p>
                            
                            {!auth.user ? (
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <Link href="/register">
                                        <Button size="lg" variant="secondary" className="w-full sm:w-auto text-lg px-8 py-4">
                                            Get Started Free ✨
                                        </Button>
                                    </Link>
                                    <Link href="/login">
                                        <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-blue-600">
                                            Sign In
                                        </Button>
                                    </Link>
                                </div>
                            ) : (
                                <Link href="/transactions">
                                    <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                                        View Your Transactions 📊
                                    </Button>
                                </Link>
                            )}
                        </div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="bg-gray-900 text-white py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <div className="flex items-center justify-center space-x-2 mb-4">
                                <DollarSign className="h-6 w-6 text-green-400" />
                                <span className="text-xl font-bold">FinanceTracker</span>
                            </div>
                            <p className="text-gray-400">
                                Take control of your financial future, one transaction at a time.
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}