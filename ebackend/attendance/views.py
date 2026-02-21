from rest_framework.views import APIView
from rest_framework.response import Response
from .models import AttendanceSession, AttendanceRecord
from classes.models import Class

class StartSessionView(APIView):
    def post(self, request):
        class_id = request.data.get("class_id")

        session = AttendanceSession.objects.create(
            class_obj_id=class_id,
            started_by=request.user
        )

        return Response({"session_id": session.id})


class MarkAttendanceView(APIView):
    def post(self, request):
        session_id = request.data.get("session_id")
        records = request.data.get("records")

        for record in records:
            AttendanceRecord.objects.create(
                session_id=session_id,
                student_name=record['student_name'],
                reg_no=record['reg_no'],
                status=record['status']
            )

        return Response({"message": "Attendance Marked"})


class FinishSessionView(APIView):
    def post(self, request):
        session_id = request.data.get("session_id")

        session = AttendanceSession.objects.get(id=session_id)
        session.completed = True
        session.save()

        return Response({"message": "Session Completed"})

