
import json

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from .models import Inquiry
from .serializers import RegisterSerializer


@api_view(["GET"])
def home(request):
    return Response({
        "message": "Welcome to Cedarline Digital Studio!",
        "status": "success"
    })


@api_view(["POST"])
def register(request):
    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response({
            "message": "Registration successful!"
        }, status=status.HTTP_201_CREATED)

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def dashboard(request):
    return Response({
        "message": "Welcome to your dashboard!",
        "username": request.user.username,
        "email": request.user.email
    })


@csrf_exempt
def create_inquiry(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)

            inquiry = Inquiry.objects.create(
                name=data["name"],
                email=data["email"],
                service=data["service"],
                message=data["message"],
            )

            return JsonResponse({
                "status": "success",
                "message": "Your inquiry was received!",
                "id": inquiry.id,
            }, status=201)

        except (KeyError, ValueError, json.JSONDecodeError):
            return JsonResponse({
                "status": "error",
                "message": "Please check your information."
            }, status=400)

    return JsonResponse({
        "message": "Method not allowed"
    }, status=405)
