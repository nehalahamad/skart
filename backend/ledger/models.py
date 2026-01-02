from django.db import models


class LedgerAccount(models.Model):
    vendor = models.OneToOneField("vendors.Vendor", on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return f"Ledger for {self.vendor.name}"


class LedgerEntry(models.Model):
    ENTRY_TYPES = [
        ("sale", "Sale"),
        ("commission", "Commission"),
        ("commission_fixed", "Commission Fixed"),
        ("commission_reversal", "Commission Reversal"),
        ("commission_fixed_reversal", "Commission Fixed Reversal"),
        ("refund", "Refund"),
        ("payout", "Payout"),
    ]

    account = models.ForeignKey(
        LedgerAccount, on_delete=models.CASCADE, related_name="entries"
    )
    amount_paise = models.BigIntegerField(help_text="Positive = credit to vendor")
    entry_type = models.CharField(max_length=64, choices=ENTRY_TYPES)
    reference = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.entry_type} {self.amount_paise}"
