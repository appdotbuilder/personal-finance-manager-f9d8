<?php

namespace Database\Factories;

use App\Models\TransactionCategory;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\TransactionCategory>
 */
class TransactionCategoryFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<\App\Models\TransactionCategory>
     */
    protected $model = TransactionCategory::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $categories = [
            'Food & Dining' => '#EF4444',
            'Transportation' => '#3B82F6',
            'Shopping' => '#8B5CF6',
            'Entertainment' => '#EC4899',
            'Bills & Utilities' => '#F59E0B',
            'Healthcare' => '#10B981',
            'Travel' => '#06B6D4',
            'Education' => '#6366F1',
            'Salary' => '#22C55E',
            'Freelance' => '#84CC16',
            'Investment' => '#14B8A6',
            'Other' => '#6B7280',
        ];

        $category = $this->faker->randomElement(array_keys($categories));
        
        return [
            'name' => $category,
            'color' => $categories[$category],
            'type' => $this->faker->randomElement(['income', 'expense', 'both']),
            'is_default' => false,
        ];
    }

    /**
     * Indicate that the category is a default system category.
     *
     * @return static
     */
    public function default(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_default' => true,
        ]);
    }
}