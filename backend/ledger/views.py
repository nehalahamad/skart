from rest_framework.response import Response
from rest_framework.views import APIView


class LedgerPingView(APIView):
    def get(self, request):
        return Response({"status": "ledger-ready"})
