from django.urls import path
from .views import CartPingView

urlpatterns = [
    path("", CartPingView.as_view(), name="cart-ping"),
]

