<?php

namespace Database\Seeders;

use App\Models\TransactionCategory;
use Illuminate\Database\Seeder;

class TransactionCategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            // Expense categories
            ['name' => 'Food & Dining', 'color' => '#EF4444', 'type' => 'expense', 'is_default' => true],
            ['name' => 'Transportation', 'color' => '#3B82F6', 'type' => 'expense', 'is_default' => true],
            ['name' => 'Shopping', 'color' => '#8B5CF6', 'type' => 'expense', 'is_default' => true],
            ['name' => 'Entertainment', 'color' => '#EC4899', 'type' => 'expense', 'is_default' => true],
            ['name' => 'Bills & Utilities', 'color' => '#F59E0B', 'type' => 'expense', 'is_default' => true],
            ['name' => 'Healthcare', 'color' => '#10B981', 'type' => 'expense', 'is_default' => true],
            ['name' => 'Travel', 'color' => '#06B6D4', 'type' => 'expense', 'is_default' => true],
            ['name' => 'Education', 'color' => '#6366F1', 'type' => 'expense', 'is_default' => true],
            
            // Income categories  
            ['name' => 'Salary', 'color' => '#22C55E', 'type' => 'income', 'is_default' => true],
            ['name' => 'Freelance', 'color' => '#84CC16', 'type' => 'income', 'is_default' => true],
            ['name' => 'Investment', 'color' => '#14B8A6', 'type' => 'income', 'is_default' => true],
            ['name' => 'Business Income', 'color' => '#F97316', 'type' => 'income', 'is_default' => true],
            ['name' => 'Gifts', 'color' => '#EC4899', 'type' => 'income', 'is_default' => true],
            
            // Both categories
            ['name' => 'Other', 'color' => '#6B7280', 'type' => 'both', 'is_default' => true],
        ];

        foreach ($categories as $category) {
            TransactionCategory::create($category);
        }
    }
}