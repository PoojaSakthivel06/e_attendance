from django.urls import path
from .views import StartSessionView, MarkAttendanceView, FinishSessionView

urlpatterns = [
    path('start/', StartSessionView.as_view()),
    path('mark/', MarkAttendanceView.as_view()),
    path('finish/', FinishSessionView.as_view()),
]
