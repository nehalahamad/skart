from django.db import models


class PaymentIntent(models.Model):
    GATEWAY_CHOICES = [
        ("razorpay", "Razorpay"),
    ]
    STATUS_CHOICES = [
        ("created", "Created"),
        ("paid", "Paid"),
        ("failed", "Failed"),
        ("refunded", "Refunded"),
    ]

    gateway = models.CharField(max_length=32, choices=GATEWAY_CHOICES, default="razorpay")
    parent_order = models.ForeignKey(
        "orders.ParentOrder", on_delete=models.CASCADE, related_name="payments"
    )
    amount_paise = models.BigIntegerField()
    currency = models.CharField(max_length=3, default="INR")
    gateway_order_id = models.CharField(max_length=128, blank=True)
    gateway_payment_id = models.CharField(max_length=128, blank=True)
    status = models.CharField(max_length=32, choices=STATUS_CHOICES, default="created")
    raw_payload = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-id"]

    def __str__(self) -> str:
        return f"{self.gateway} payment {self.id} ({self.status})"
