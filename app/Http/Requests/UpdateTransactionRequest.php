<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateTransactionRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user()->id === $this->route('transaction')->user_id;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'type' => 'required|in:income,expense',
            'amount' => 'required|numeric|min:0.01|max:999999.99',
            'description' => 'required|string|max:255',
            'transaction_date' => 'required|date|before_or_equal:today',
            'transaction_category_id' => 'required|exists:transaction_categories,id',
            'notes' => 'nullable|string|max:1000',
            'receipt_image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'remove_receipt' => 'nullable|boolean',
        ];
    }

    /**
     * Get custom error messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'type.required' => 'Please select whether this is income or an expense.',
            'type.in' => 'Transaction type must be either income or expense.',
            'amount.required' => 'Please enter the transaction amount.',
            'amount.numeric' => 'Amount must be a valid number.',
            'amount.min' => 'Amount must be at least $0.01.',
            'amount.max' => 'Amount cannot exceed $999,999.99.',
            'description.required' => 'Please provide a description for this transaction.',
            'description.max' => 'Description cannot exceed 255 characters.',
            'transaction_date.required' => 'Please select the transaction date.',
            'transaction_date.date' => 'Please provide a valid date.',
            'transaction_date.before_or_equal' => 'Transaction date cannot be in the future.',
            'transaction_category_id.required' => 'Please select a category.',
            'transaction_category_id.exists' => 'Selected category is invalid.',
            'notes.max' => 'Notes cannot exceed 1000 characters.',
            'receipt_image.image' => 'Receipt must be an image file.',
            'receipt_image.mimes' => 'Receipt image must be a JPEG, PNG, JPG, GIF, or WebP file.',
            'receipt_image.max' => 'Receipt image cannot be larger than 2MB.',
        ];
    }
}