<?php

// Post.php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Post extends Model
{
    use HasFactory;

    protected $fillable = [
        'title', 'description', 'status', 'priority', 'due_date', 'category_id', 'user_email'
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}
