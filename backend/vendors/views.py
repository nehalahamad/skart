from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Vendor


class VendorListView(APIView):
    def get(self, request):
        data = list(
            Vendor.objects.values("id", "name", "slug", "status", "support_email")
        )
        return Response(data)
