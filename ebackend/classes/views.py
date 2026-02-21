from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Class
from .serializers import ClassSerializer

class CreateClassView(APIView):
    def post(self, request):
        data = request.data
        data['mentor'] = request.user.id
        serializer = ClassSerializer(data=data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)
