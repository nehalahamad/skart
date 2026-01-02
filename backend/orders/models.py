from django.conf import settings
from django.db import models
from django.utils import timezone


class ParentOrder(models.Model):
    STATUS_CHOICES = [
        ("draft", "Draft"),
        ("pending_payment", "Pending Payment"),
        ("paid", "Paid"),
        ("completed", "Completed"),
        ("cancelled", "Cancelled"),
    ]

    customer = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT)
    status = models.CharField(max_length=32, choices=STATUS_CHOICES, default="draft")
    currency = models.CharField(max_length=3, default="INR")
    item_total_paise = models.BigIntegerField(default=0)
    discount_total_paise = models.BigIntegerField(default=0)
    shipping_total_paise = models.BigIntegerField(default=0)
    payable_total_paise = models.BigIntegerField(default=0)
    free_shipping_threshold_paise = models.BigIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return f"Order {self.id}"


class VendorOrder(models.Model):
    STATUS_CHOICES = [
        ("pending_payment", "Pending Payment"),
        ("processing", "Processing"),
        ("shipped", "Shipped"),
        ("delivered", "Delivered"),
        ("return_window_open", "Return Window Open"),
        ("payout_eligible", "Payout Eligible"),
    ]

    parent = models.ForeignKey(
        ParentOrder, on_delete=models.CASCADE, related_name="vendor_orders"
    )
    vendor = models.ForeignKey("vendors.Vendor", on_delete=models.PROTECT)
    status = models.CharField(max_length=32, choices=STATUS_CHOICES, default="pending_payment")
    item_total_paise = models.BigIntegerField(default=0)
    shipping_share_paise = models.BigIntegerField(default=0)
    commission_percent_paise = models.BigIntegerField(default=0)
    commission_fixed_paise = models.BigIntegerField(default=0)
    vendor_net_paise = models.BigIntegerField(default=0)
    delivered_at = models.DateTimeField(null=True, blank=True)
    payout_eligible_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-id"]

    def mark_delivered(self):
        self.delivered_at = timezone.now()
        self.status = "delivered"
        self.payout_eligible_at = self.delivered_at + timezone.timedelta(days=7)
        self.save(update_fields=["delivered_at", "status", "payout_eligible_at"])

    def __str__(self) -> str:
        return f"VendorOrder {self.id} - {self.vendor.name}"


class OrderItem(models.Model):
    RETURN_STATUS_CHOICES = [
        ("none", "None"),
        ("requested", "Requested"),
        ("approved", "Approved"),
        ("received", "Received"),
        ("refunded", "Refunded"),
        ("rejected", "Rejected"),
    ]

    vendor_order = models.ForeignKey(
        VendorOrder, on_delete=models.CASCADE, related_name="items"
    )
    product = models.ForeignKey("catalog.Product", on_delete=models.PROTECT)
    sku = models.ForeignKey("catalog.SKU", on_delete=models.PROTECT)
    qty = models.PositiveIntegerField()
    unit_price_paise = models.BigIntegerField()
    subtotal_paise = models.BigIntegerField()
    return_status = models.CharField(max_length=32, choices=RETURN_STATUS_CHOICES, default="none")
    qty_returned = models.PositiveIntegerField(default=0)
    refund_amount_paise = models.BigIntegerField(default=0)

    def __str__(self) -> str:
        return f"{self.product.title} x {self.qty}"
