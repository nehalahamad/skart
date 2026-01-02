from django.urls import path
from .views import LedgerPingView

urlpatterns = [
    path("", LedgerPingView.as_view(), name="ledger-ping"),
]

