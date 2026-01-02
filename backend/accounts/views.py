from rest_framework.response import Response
from rest_framework.views import APIView


class MeView(APIView):
    def get(self, request):
        user = request.user if request.user.is_authenticated else None
        return Response(
            {
                "authenticated": bool(user),
                "username": getattr(user, "username", None),
            }
        )
