<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * App\Models\TransactionCategory
 *
 * @property int $id
 * @property string $name
 * @property string $color
 * @property string $type
 * @property bool $is_default
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Transaction> $transactions
 * @property-read int|null $transactions_count
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory query()
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory whereColor($value)
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory whereIsDefault($value)
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory whereType($value)
 * @method static \Illuminate\Database\Eloquent\Builder|TransactionCategory whereUpdatedAt($value)
 * @method static \Database\Factories\TransactionCategoryFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class TransactionCategory extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'color',
        'type',
        'is_default',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'is_default' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the transactions for the category.
     *
     * @return \Illuminate\Database\Eloquent\Relations\HasMany
     */
    public function transactions(): HasMany
    {
        return $this->hasMany(Transaction::class);
    }

    /**
     * Scope a query to only include categories suitable for a transaction type.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @param  string  $transactionType
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeForType($query, string $transactionType)
    {
        return $query->where(function ($query) use ($transactionType) {
            $query->where('type', $transactionType)
                  ->orWhere('type', 'both');
        });
    }
}