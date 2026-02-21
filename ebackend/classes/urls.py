from django.urls import path
from .views import CreateClassView

urlpatterns = [
    path('create/', CreateClassView.as_view()),
]
