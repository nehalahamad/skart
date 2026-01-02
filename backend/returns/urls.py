from django.urls import path
from .views import ReturnsPingView

urlpatterns = [
    path("", ReturnsPingView.as_view(), name="returns-ping"),
]

