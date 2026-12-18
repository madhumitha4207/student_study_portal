
import json
from django.shortcuts import render, redirect
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from rest_framework.authtoken.models import Token


# HTML Authentication Views

# --- Unnoda Pazhaya HTML Views (Edhuvum Maarala) ---

def register_view(request):
    if request.method == 'POST':
        student_name = request.POST.get('student_name')
        email = request.POST.get('email')
        username = request.POST.get('username')
        password = request.POST.get('password')
        confirm_password = request.POST.get('confirm_password')

        if password != confirm_password:
            messages.error(request, "Passwords do not match!")
            return redirect('register')

        if User.objects.filter(username=username).exists():
            messages.error(request, "Username already exists!")
            return redirect('register')

        User.objects.create_user(
            username=username,
            email=email,
            password=password,
            first_name=student_name
        )
        messages.success(request, "Registration successful! Please login.")
        return redirect('login')

    return render(request, 'accounts/register.html')


def login_view(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')

        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)
            return redirect('profile')

        messages.error(request, "Invalid username or password!")

    return render(request, 'accounts/login.html')


def logout_view(request):
    logout(request)
    return redirect('login')


@login_required(login_url='login')
def profile_view(request):
    return render(request, 'accounts/profile.html')


# React API Authentication Views

@csrf_exempt
def api_register(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
        except json.JSONDecodeError:
            return JsonResponse({'error': 'Invalid JSON'}, status=400)

        username = data.get('username')
        password = data.get('password')

        if not username or not password:
            return JsonResponse(
                {'error': 'Username and password are required'},
                status=400
            )

        if User.objects.filter(username=username).exists():
            return JsonResponse(
                {'error': 'Username already exists'},
                status=400
            )

        user = User.objects.create_user(
            username=username,
            email=data.get('email', ''),
            first_name=data.get('first_name', ''),
            password=password
        )

        return JsonResponse({
            'status': 'OK',
            'message': 'User registered successfully',
            'id': user.id,
            'username': user.username,
            'is_staff': user.is_staff
        }, status=201)

    return JsonResponse(
        {'error': 'Only POST method allowed'},
        status=405
    )


@csrf_exempt
def api_login(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
        except json.JSONDecodeError:
            return JsonResponse({'error': 'Invalid JSON'}, status=400)

        user = authenticate(
            username=data.get('username'),
            password=data.get('password')
        )

        if user is not None:
            token, created = Token.objects.get_or_create(user=user)

            return JsonResponse({
                'status': 'OK',
                'message': 'Login successful',
                'username': user.username,
                'is_staff': user.is_staff,
                'token': token.key
            }, status=200)

        return JsonResponse({
            'error': 'Invalid username or password'
        }, status=401)

    return JsonResponse({
        'error': 'Only POST method allowed'
    }, status=405)


def api_profile(request):
    if request.user.is_authenticated:
        return JsonResponse({
            'id': request.user.id,
            'username': request.user.username,
            'email': request.user.email,
            'first_name': request.user.first_name,
            'is_staff': request.user.is_staff
        }, status=200)

    return JsonResponse({'error': 'Not logged in'}, status=401)


@csrf_exempt
def api_logout(request):
    if request.method == 'POST':
        logout(request)
        return JsonResponse({
            'status': 'OK',
            'message': 'Logged out successfully'
        }, status=200)

    return JsonResponse({
        'error': 'Only POST method allowed'
    }, status=405)
