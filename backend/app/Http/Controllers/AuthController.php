<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(RegisterRequest $request) {
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password)
        ]);

        Auth::login($user);

        $request->session()->regenerate();

        return response()->json([
            'success' => true,
            'message' => 'Registedred successfully'
        ], 201);
    }

     public function login(LoginRequest $request) {
        if (!Auth::attempt($request->validated())) {
             return response()->json([
                'success' => false,
                'message' => 'Invalid'
            ], 401);
        }
        
        $request->session()->regenerate();

        return response()->json([
            'success' => true,
            'message' => 'Login successful'
        ], 200);
    }

    public function logout(Request $request) {
       Auth::guard('web')->logout();
        
       $request->session()->invalidate();
    $request->session()->regenerateToken();

        return response()->json([
            'success' => true,
            'message' => 'Logout successful'
        ], 200);
    }

    public function user(Request $request)
    {
        return response()->json([
            'user' => $request->user(),
        ]);
    }
}
