from django.urls import path
from .views import PaymentPingView

urlpatterns = [
    path("", PaymentPingView.as_view(), name="payments-ping"),
]

