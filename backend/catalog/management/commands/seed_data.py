from django.core.management.base import BaseCommand
from django.utils.text import slugify
from vendors.models import Vendor
from catalog.models import Category, Product, SKU


class Command(BaseCommand):
    help = 'Seeds the database with dummy products'

    def handle(self, *args, **options):
        self.stdout.write('Seeding data...')

        # Create Vendors
        vendors_data = [
            {
                'name': 'Varanasi Silk House',
                'status': 'active',
                'support_email': 'support@varanasihouse.com',
                'support_phone': '+91 9876543210',
                'pickup_address': 'Vishwanath Gali, Varanasi, UP 221001',
            },
            {
                'name': 'Rajasthan Handicrafts',
                'status': 'active',
                'support_email': 'info@rajasthancraft.com',
                'support_phone': '+91 9876543211',
                'pickup_address': 'Johari Bazaar, Jaipur, RJ 302001',
            },
            {
                'name': 'Chennai Silks',
                'status': 'active',
                'support_email': 'care@chennaisilks.com',
                'support_phone': '+91 9876543212',
                'pickup_address': 'T Nagar, Chennai, TN 600017',
            },
            {
                'name': 'Bengal Looms',
                'status': 'active',
                'support_email': 'hello@bengallooms.com',
                'support_phone': '+91 9876543213',
                'pickup_address': 'Gariahat, Kolkata, WB 700019',
            },
        ]

        vendors = {}
        for data in vendors_data:
            vendor, created = Vendor.objects.get_or_create(
                slug=slugify(data['name']),
                defaults=data
            )
            vendors[data['name']] = vendor
            status = 'Created' if created else 'Exists'
            self.stdout.write(f"  {status}: Vendor - {vendor.name}")

        # Create Categories
        categories_data = [
            {'name': 'Sarees', 'slug': 'sarees'},
            {'name': 'Kurtas', 'slug': 'kurtas'},
            {'name': 'Lehengas', 'slug': 'lehengas'},
            {'name': 'Jewelry', 'slug': 'jewelry'},
            {'name': 'Home Decor', 'slug': 'home-decor'},
            {'name': 'Handicrafts', 'slug': 'handicrafts'},
        ]

        categories = {}
        for data in categories_data:
            category, created = Category.objects.get_or_create(
                slug=data['slug'],
                defaults={'name': data['name']}
            )
            categories[data['name']] = category
            status = 'Created' if created else 'Exists'
            self.stdout.write(f"  {status}: Category - {category.name}")

        # Create Products with SKUs
        products_data = [
            # Sarees
            {
                'vendor': 'Varanasi Silk House',
                'category': 'Sarees',
                'title': 'Royal Banarasi Silk Saree - Red Gold',
                'slug': 'royal-banarasi-silk-saree-red-gold',
                'description': 'Exquisite handwoven Banarasi silk saree with intricate gold zari work. Perfect for weddings and special occasions. Features traditional motifs with a modern touch.',
                'skus': [
                    {'code': 'BNR-RG-001', 'price_paise': 2499900, 'stock_qty': 15, 'attributes': {'color': 'Red & Gold', 'fabric': 'Pure Silk'}},
                ]
            },
            {
                'vendor': 'Varanasi Silk House',
                'category': 'Sarees',
                'title': 'Classic Banarasi Saree - Royal Blue',
                'slug': 'classic-banarasi-saree-royal-blue',
                'description': 'Traditional Banarasi saree in stunning royal blue with silver zari border. Handcrafted by master weavers of Varanasi.',
                'skus': [
                    {'code': 'BNR-RB-002', 'price_paise': 1899900, 'stock_qty': 20, 'attributes': {'color': 'Royal Blue', 'fabric': 'Pure Silk'}},
                ]
            },
            {
                'vendor': 'Varanasi Silk House',
                'category': 'Sarees',
                'title': 'Banarasi Brocade Saree - Pink',
                'slug': 'banarasi-brocade-saree-pink',
                'description': 'Beautiful brocade Banarasi saree in pink with golden motifs. Lightweight yet elegant, perfect for festivities.',
                'skus': [
                    {'code': 'BNR-PK-003', 'price_paise': 1599900, 'stock_qty': 25, 'attributes': {'color': 'Pink', 'fabric': 'Brocade Silk'}},
                ]
            },
            {
                'vendor': 'Chennai Silks',
                'category': 'Sarees',
                'title': 'Kanchipuram Silk Saree - Temple Border',
                'slug': 'kanchipuram-silk-saree-temple-border',
                'description': 'Authentic Kanchipuram silk saree with traditional temple border design. Pure mulberry silk with real gold zari.',
                'skus': [
                    {'code': 'KAN-TB-001', 'price_paise': 3599900, 'stock_qty': 10, 'attributes': {'color': 'Maroon & Gold', 'fabric': 'Kanchipuram Silk'}},
                ]
            },
            {
                'vendor': 'Chennai Silks',
                'category': 'Sarees',
                'title': 'Kanchipuram Wedding Saree - Emerald',
                'slug': 'kanchipuram-wedding-saree-emerald',
                'description': 'Stunning emerald green Kanchipuram saree with rich pallu. A timeless piece for brides.',
                'skus': [
                    {'code': 'KAN-EM-002', 'price_paise': 4299900, 'stock_qty': 8, 'attributes': {'color': 'Emerald Green', 'fabric': 'Pure Silk'}},
                ]
            },
            {
                'vendor': 'Bengal Looms',
                'category': 'Sarees',
                'title': 'Jamdani Cotton Saree - White',
                'slug': 'jamdani-cotton-saree-white',
                'description': 'Handwoven Jamdani saree from Bengal. Delicate floral patterns on fine cotton. Perfect for summer.',
                'skus': [
                    {'code': 'JAM-WH-001', 'price_paise': 899900, 'stock_qty': 30, 'attributes': {'color': 'White', 'fabric': 'Cotton'}},
                ]
            },
            {
                'vendor': 'Bengal Looms',
                'category': 'Sarees',
                'title': 'Tant Saree - Yellow Mustard',
                'slug': 'tant-saree-yellow-mustard',
                'description': 'Traditional Bengali Tant saree in vibrant mustard yellow. Light, breathable, and perfect for daily wear.',
                'skus': [
                    {'code': 'TNT-YM-001', 'price_paise': 349900, 'stock_qty': 50, 'attributes': {'color': 'Mustard Yellow', 'fabric': 'Cotton'}},
                ]
            },
            {
                'vendor': 'Varanasi Silk House',
                'category': 'Sarees',
                'title': 'Banarasi Silk Saree - Wine Gold Floral',
                'slug': 'banarasi-silk-saree-wine-gold-floral',
                'description': 'Luxurious handwoven Banarasi silk saree in rich wine/maroon with intricate golden floral zari work throughout. Features stunning gold leaf and vine motifs with a heavy ornate border. Perfect for weddings, receptions, and grand celebrations.',
                'skus': [
                    {'code': 'BNR-WG-004', 'price_paise': 2899900, 'stock_qty': 12, 'attributes': {'color': 'Wine & Gold', 'fabric': 'Pure Banarasi Silk', 'work': 'Zari Floral'}},
                ]
            },
            {
                'vendor': 'Varanasi Silk House',
                'category': 'Sarees',
                'title': 'Coral Pink Banarasi Saree - Bridal Collection',
                'slug': 'coral-pink-banarasi-saree-bridal',
                'description': 'Exquisite coral pink Banarasi silk saree with rich golden zari work. Features elaborate pallu with traditional temple and paisley designs. The intricate border showcases heritage motifs passed down through generations. A stunning choice for brides and festive occasions.',
                'skus': [
                    {'code': 'BNR-CP-005', 'price_paise': 3299900, 'stock_qty': 8, 'attributes': {'color': 'Coral Pink & Gold', 'fabric': 'Pure Banarasi Silk', 'work': 'Heavy Zari'}},
                ]
            },
            {
                'vendor': 'Chennai Silks',
                'category': 'Sarees',
                'title': 'Peacock Design Silk Saree - Teal Green',
                'slug': 'peacock-design-silk-saree-teal-green',
                'description': 'Magnificent teal green silk saree featuring an exquisite peacock design on the pallu. Golden circular motifs scattered across the body with intricate border work. The stunning peacock artwork represents grace and beauty. Perfect for special occasions and festivities.',
                'skus': [
                    {'code': 'KAN-PK-003', 'price_paise': 3899900, 'stock_qty': 10, 'attributes': {'color': 'Teal Green & Gold', 'fabric': 'Kanchipuram Silk', 'work': 'Peacock Zari'}},
                ]
            },
            {
                'vendor': 'Varanasi Silk House',
                'category': 'Sarees',
                'title': 'Banarasi Silk Saree - Magenta Brocade',
                'slug': 'banarasi-silk-saree-magenta-brocade',
                'description': 'Stunning magenta Banarasi brocade saree with all-over golden zari weaving. Traditional butis and elaborate pallu make this a masterpiece. Handwoven by skilled artisans of Varanasi.',
                'skus': [
                    {'code': 'BNR-MG-006', 'price_paise': 2699900, 'stock_qty': 15, 'attributes': {'color': 'Magenta & Gold', 'fabric': 'Brocade Silk', 'work': 'Zari Brocade'}},
                ]
            },
            {
                'vendor': 'Chennai Silks',
                'category': 'Sarees',
                'title': 'Kanchipuram Bridal Saree - Crimson Red',
                'slug': 'kanchipuram-bridal-saree-crimson-red',
                'description': 'Traditional Kanchipuram bridal saree in auspicious crimson red with pure gold zari. Features classic temple border and rich pallu with divine motifs. A timeless treasure for the discerning bride.',
                'skus': [
                    {'code': 'KAN-CR-004', 'price_paise': 4599900, 'stock_qty': 6, 'attributes': {'color': 'Crimson Red & Gold', 'fabric': 'Pure Kanchipuram Silk', 'work': 'Temple Border'}},
                ]
            },
            {
                'vendor': 'Bengal Looms',
                'category': 'Sarees',
                'title': 'Baluchari Silk Saree - Purple',
                'slug': 'baluchari-silk-saree-purple',
                'description': 'Authentic Baluchari silk saree from Bengal in royal purple. Features mythological scenes woven into the pallu using traditional techniques. A collector piece for connoisseurs.',
                'skus': [
                    {'code': 'BAL-PL-001', 'price_paise': 1999900, 'stock_qty': 18, 'attributes': {'color': 'Purple & Gold', 'fabric': 'Baluchari Silk', 'work': 'Narrative Weave'}},
                ]
            },
            {
                'vendor': 'Varanasi Silk House',
                'category': 'Sarees',
                'title': 'Banarasi Organza Saree - Ivory Gold',
                'slug': 'banarasi-organza-saree-ivory-gold',
                'description': 'Elegant Banarasi organza saree in ivory with delicate gold zari work. Lightweight and graceful with subtle shimmer. Perfect for daytime celebrations and elegant gatherings.',
                'skus': [
                    {'code': 'BNR-IV-007', 'price_paise': 1799900, 'stock_qty': 22, 'attributes': {'color': 'Ivory & Gold', 'fabric': 'Organza Silk', 'work': 'Light Zari'}},
                ]
            },
            {
                'vendor': 'Chennai Silks',
                'category': 'Sarees',
                'title': 'Kanchipuram Saree - Royal Purple',
                'slug': 'kanchipuram-saree-royal-purple',
                'description': 'Regal Kanchipuram silk saree in deep purple with contrasting gold border. Traditional checked pattern with peacock motifs. Handwoven with pure mulberry silk and real zari.',
                'skus': [
                    {'code': 'KAN-RP-005', 'price_paise': 3799900, 'stock_qty': 9, 'attributes': {'color': 'Royal Purple & Gold', 'fabric': 'Kanchipuram Silk', 'work': 'Peacock Border'}},
                ]
            },
            {
                'vendor': 'Varanasi Silk House',
                'category': 'Sarees',
                'title': 'Banarasi Saree - Mustard Antique Gold',
                'slug': 'banarasi-saree-mustard-antique-gold',
                'description': 'Warm mustard Banarasi silk saree with antique gold zari weaving. Features traditional meenakari-inspired patterns. Rich texture and vintage appeal.',
                'skus': [
                    {'code': 'BNR-MA-008', 'price_paise': 2399900, 'stock_qty': 14, 'attributes': {'color': 'Mustard & Antique Gold', 'fabric': 'Pure Silk', 'work': 'Meenakari Zari'}},
                ]
            },
            {
                'vendor': 'Bengal Looms',
                'category': 'Sarees',
                'title': 'Tussar Silk Saree - Natural Beige',
                'slug': 'tussar-silk-saree-natural-beige',
                'description': 'Handwoven Tussar silk saree in natural beige with tribal-inspired hand-painted motifs. Eco-friendly wild silk with earthy charm. Perfect for art lovers and eco-conscious buyers.',
                'skus': [
                    {'code': 'TUS-NB-001', 'price_paise': 1299900, 'stock_qty': 28, 'attributes': {'color': 'Natural Beige', 'fabric': 'Tussar Silk', 'work': 'Hand Painted'}},
                ]
            },
            {
                'vendor': 'Chennai Silks',
                'category': 'Sarees',
                'title': 'Kanchipuram Silk - Navy Blue Temple',
                'slug': 'kanchipuram-silk-navy-blue-temple',
                'description': 'Striking navy blue Kanchipuram silk saree with classic temple border in gold. Features traditional coin and rudraksha motifs. A sophisticated choice for ceremonies.',
                'skus': [
                    {'code': 'KAN-NB-006', 'price_paise': 3599900, 'stock_qty': 11, 'attributes': {'color': 'Navy Blue & Gold', 'fabric': 'Kanchipuram Silk', 'work': 'Temple Zari'}},
                ]
            },
            {
                'vendor': 'Varanasi Silk House',
                'category': 'Sarees',
                'title': 'Banarasi Tissue Saree - Blush Pink',
                'slug': 'banarasi-tissue-saree-blush-pink',
                'description': 'Delicate Banarasi tissue silk saree in blush pink with rose gold zari. Lightweight with beautiful drape. Features dainty floral bootis throughout. Ideal for engagement and mehendi ceremonies.',
                'skus': [
                    {'code': 'BNR-BP-009', 'price_paise': 1999900, 'stock_qty': 20, 'attributes': {'color': 'Blush Pink & Rose Gold', 'fabric': 'Tissue Silk', 'work': 'Floral Zari'}},
                ]
            },
            # Kurtas
            {
                'vendor': 'Rajasthan Handicrafts',
                'category': 'Kurtas',
                'title': 'Bandhani Print Kurta - Men',
                'slug': 'bandhani-print-kurta-men',
                'description': 'Traditional Rajasthani Bandhani print kurta. Perfect for festive occasions.',
                'skus': [
                    {'code': 'BDN-KM-S', 'price_paise': 149900, 'stock_qty': 40, 'attributes': {'size': 'S', 'color': 'Multi'}},
                    {'code': 'BDN-KM-M', 'price_paise': 149900, 'stock_qty': 45, 'attributes': {'size': 'M', 'color': 'Multi'}},
                    {'code': 'BDN-KM-L', 'price_paise': 149900, 'stock_qty': 35, 'attributes': {'size': 'L', 'color': 'Multi'}},
                    {'code': 'BDN-KM-XL', 'price_paise': 159900, 'stock_qty': 30, 'attributes': {'size': 'XL', 'color': 'Multi'}},
                ]
            },
            {
                'vendor': 'Rajasthan Handicrafts',
                'category': 'Kurtas',
                'title': 'Chikankari Kurta - Women',
                'slug': 'chikankari-kurta-women',
                'description': 'Elegant white Chikankari embroidered kurta. Handcrafted by skilled artisans.',
                'skus': [
                    {'code': 'CHK-KW-S', 'price_paise': 199900, 'stock_qty': 25, 'attributes': {'size': 'S', 'color': 'White'}},
                    {'code': 'CHK-KW-M', 'price_paise': 199900, 'stock_qty': 30, 'attributes': {'size': 'M', 'color': 'White'}},
                    {'code': 'CHK-KW-L', 'price_paise': 199900, 'stock_qty': 28, 'attributes': {'size': 'L', 'color': 'White'}},
                ]
            },
            # Jewelry
            {
                'vendor': 'Rajasthan Handicrafts',
                'category': 'Jewelry',
                'title': 'Kundan Necklace Set',
                'slug': 'kundan-necklace-set',
                'description': 'Traditional Kundan necklace with matching earrings. Perfect for bridal trousseau.',
                'skus': [
                    {'code': 'KND-NS-001', 'price_paise': 1299900, 'stock_qty': 15, 'attributes': {'type': 'Necklace Set', 'material': 'Kundan'}},
                ]
            },
            {
                'vendor': 'Rajasthan Handicrafts',
                'category': 'Jewelry',
                'title': 'Meenakari Jhumka Earrings',
                'slug': 'meenakari-jhumka-earrings',
                'description': 'Colorful Meenakari jhumka earrings. Traditional Rajasthani craftsmanship.',
                'skus': [
                    {'code': 'MNK-JK-001', 'price_paise': 249900, 'stock_qty': 60, 'attributes': {'type': 'Earrings', 'material': 'Meenakari'}},
                ]
            },
            # Home Decor
            {
                'vendor': 'Rajasthan Handicrafts',
                'category': 'Home Decor',
                'title': 'Blue Pottery Vase',
                'slug': 'blue-pottery-vase',
                'description': 'Authentic Jaipur blue pottery vase. Hand-painted with traditional motifs.',
                'skus': [
                    {'code': 'BPV-SM-001', 'price_paise': 89900, 'stock_qty': 40, 'attributes': {'size': 'Small', 'height': '6 inch'}},
                    {'code': 'BPV-MD-001', 'price_paise': 149900, 'stock_qty': 30, 'attributes': {'size': 'Medium', 'height': '10 inch'}},
                    {'code': 'BPV-LG-001', 'price_paise': 249900, 'stock_qty': 20, 'attributes': {'size': 'Large', 'height': '14 inch'}},
                ]
            },
            {
                'vendor': 'Bengal Looms',
                'category': 'Home Decor',
                'title': 'Dokra Art Wall Hanging',
                'slug': 'dokra-art-wall-hanging',
                'description': 'Traditional Dokra metal craft wall hanging from Bengal. Ancient lost-wax casting technique.',
                'skus': [
                    {'code': 'DOK-WH-001', 'price_paise': 179900, 'stock_qty': 25, 'attributes': {'type': 'Wall Hanging', 'material': 'Brass'}},
                ]
            },
            # Handicrafts
            {
                'vendor': 'Bengal Looms',
                'category': 'Handicrafts',
                'title': 'Terracotta Horse Set',
                'slug': 'terracotta-horse-set',
                'description': 'Hand-painted terracotta horse figurines. Traditional Bengali folk art.',
                'skus': [
                    {'code': 'TCH-SET-001', 'price_paise': 129900, 'stock_qty': 35, 'attributes': {'pieces': '3', 'material': 'Terracotta'}},
                ]
            },
            {
                'vendor': 'Varanasi Silk House',
                'category': 'Handicrafts',
                'title': 'Wooden Ganga Aarti Lamp',
                'slug': 'wooden-ganga-aarti-lamp',
                'description': 'Traditional brass aarti lamp with wooden handle. Used in Ganga aarti ceremony.',
                'skus': [
                    {'code': 'GAL-BR-001', 'price_paise': 99900, 'stock_qty': 50, 'attributes': {'type': 'Aarti Lamp', 'material': 'Brass & Wood'}},
                ]
            },
            # Lehengas
            {
                'vendor': 'Rajasthan Handicrafts',
                'category': 'Lehengas',
                'title': 'Bridal Lehenga - Royal Maroon',
                'slug': 'bridal-lehenga-royal-maroon',
                'description': 'Stunning bridal lehenga in royal maroon with heavy gold embroidery. Complete with choli and dupatta.',
                'skus': [
                    {'code': 'BRL-RM-S', 'price_paise': 5999900, 'stock_qty': 5, 'attributes': {'size': 'S', 'color': 'Maroon'}},
                    {'code': 'BRL-RM-M', 'price_paise': 5999900, 'stock_qty': 8, 'attributes': {'size': 'M', 'color': 'Maroon'}},
                    {'code': 'BRL-RM-L', 'price_paise': 5999900, 'stock_qty': 6, 'attributes': {'size': 'L', 'color': 'Maroon'}},
                ]
            },
            {
                'vendor': 'Chennai Silks',
                'category': 'Lehengas',
                'title': 'Designer Lehenga - Pastel Pink',
                'slug': 'designer-lehenga-pastel-pink',
                'description': 'Contemporary designer lehenga in pastel pink with sequin work. Perfect for engagement ceremonies.',
                'skus': [
                    {'code': 'DLG-PP-M', 'price_paise': 3499900, 'stock_qty': 10, 'attributes': {'size': 'M', 'color': 'Pastel Pink'}},
                    {'code': 'DLG-PP-L', 'price_paise': 3499900, 'stock_qty': 12, 'attributes': {'size': 'L', 'color': 'Pastel Pink'}},
                ]
            },
        ]

        for product_data in products_data:
            vendor = vendors.get(product_data['vendor'])
            category = categories.get(product_data['category'])
            
            if not vendor:
                self.stdout.write(self.style.WARNING(f"  Skipping: Vendor '{product_data['vendor']}' not found"))
                continue

            product, created = Product.objects.get_or_create(
                slug=product_data['slug'],
                defaults={
                    'vendor': vendor,
                    'category': category,
                    'title': product_data['title'],
                    'description': product_data['description'],
                    'is_active': True,
                }
            )

            status = 'Created' if created else 'Exists'
            self.stdout.write(f"  {status}: Product - {product.title}")

            # Create SKUs for the product
            for sku_data in product_data.get('skus', []):
                sku, sku_created = SKU.objects.get_or_create(
                    code=sku_data['code'],
                    defaults={
                        'product': product,
                        'price_paise': sku_data['price_paise'],
                        'stock_qty': sku_data['stock_qty'],
                        'attributes': sku_data.get('attributes', {}),
                        'is_active': True,
                    }
                )
                if sku_created:
                    self.stdout.write(f"    Created SKU: {sku.code}")

        self.stdout.write(self.style.SUCCESS('\nData seeding completed successfully!'))
        self.stdout.write(f"  Vendors: {Vendor.objects.count()}")
        self.stdout.write(f"  Categories: {Category.objects.count()}")
        self.stdout.write(f"  Products: {Product.objects.count()}")
        self.stdout.write(f"  SKUs: {SKU.objects.count()}")

