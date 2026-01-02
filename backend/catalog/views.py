from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Product, SKU


class ProductListView(APIView):
    def get(self, request):
        products = Product.objects.filter(is_active=True).select_related('vendor', 'category').prefetch_related('skus')
        
        data = []
        for product in products:
            skus = list(product.skus.filter(is_active=True).values(
                'id', 'code', 'price_paise', 'stock_qty', 'attributes'
            ))
            
            data.append({
                'id': product.id,
                'title': product.title,
                'slug': product.slug,
                'description': product.description,
                'vendor_id': product.vendor_id,
                'vendor_name': product.vendor.name if product.vendor else None,
                'category_id': product.category_id,
                'category_name': product.category.name if product.category else None,
                'skus': skus,
                'created_at': product.created_at.isoformat(),
            })
        
        return Response(data)


class ProductDetailView(APIView):
    def get(self, request, slug):
        try:
            product = Product.objects.select_related('vendor', 'category').prefetch_related('skus').get(
                slug=slug, is_active=True
            )
        except Product.DoesNotExist:
            return Response({'error': 'Product not found'}, status=404)
        
        skus = list(product.skus.filter(is_active=True).values(
            'id', 'code', 'price_paise', 'stock_qty', 'attributes'
        ))
        
        data = {
            'id': product.id,
            'title': product.title,
            'slug': product.slug,
            'description': product.description,
            'vendor_id': product.vendor_id,
            'vendor_name': product.vendor.name if product.vendor else None,
            'category_id': product.category_id,
            'category_name': product.category.name if product.category else None,
            'skus': skus,
            'created_at': product.created_at.isoformat(),
        }
        
        return Response(data)
