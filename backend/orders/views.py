from rest_framework.response import Response
from rest_framework.views import APIView

from .models import ParentOrder


class OrderListView(APIView):
    def get(self, request):
        qs = ParentOrder.objects.all().order_by("-id")[:20]
        data = [
            {
                "id": o.id,
                "status": o.status,
                "payable_total_paise": o.payable_total_paise,
                "created_at": o.created_at,
            }
            for o in qs
        ]
        return Response(data)
