from pathlib import Path

from django import forms
from django.contrib import admin
from django.core.exceptions import PermissionDenied
from django.db import transaction
from django.shortcuts import redirect, render
from django.urls import path
from django.utils.html import format_html

from .models import InstagramPost, Poster, Price, Receipt, Review, Service, SiteSettings, Stat, Step, WeddingCard


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    def has_add_permission(self, request):
        return not SiteSettings.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(Poster)
class PosterAdmin(admin.ModelAdmin):
    list_display = ['thumb', 'title', 'category', 'published', 'order']
    list_display_links = ['thumb', 'title']
    list_editable = ['published', 'order']
    list_filter = ['category', 'published']
    search_fields = ['title', 'tag']
    readonly_fields = ['thumb']

    @admin.display(description='Preview')
    def thumb(self, obj):
        return format_html('<img src="{}" style="height:60px;border-radius:4px">', obj.image.url) if obj.image else '-'


class MultipleImageInput(forms.ClearableFileInput):
    allow_multiple_selected = True


class MultipleImageField(forms.ImageField):
    widget = MultipleImageInput

    def clean(self, data, initial=None):
        return [super(MultipleImageField, self).clean(d, initial) for d in (data if isinstance(data, (list, tuple)) else [data])]


class BulkCardsForm(forms.Form):
    # shortcut: one request uploads every file (original + thumbnail) within gunicorn's 60s timeout; ~30 designs per batch is safe
    kind = forms.ChoiceField(choices=WeddingCard.KINDS, label='Type')
    images = MultipleImageField(help_text='Select up to about 30 designs at once. Each file name becomes the design number.')
    price = forms.DecimalField(max_digits=8, decimal_places=2, min_value=0, label='Price per card (₹)')
    min_qty = forms.IntegerField(min_value=1, initial=100, label='Minimum order', help_text='100+ for cards, 1 for biodata and websites')
    tag = forms.CharField(max_length=80, required=False, help_text='Optional, e.g. "5×7 इंच · फॉइल"')


@admin.register(WeddingCard)
class WeddingCardAdmin(admin.ModelAdmin):
    list_display = ['preview', 'code', 'kind', 'title', 'price', 'min_qty', 'published', 'order']
    list_display_links = ['preview', 'code']
    list_editable = ['price', 'min_qty', 'published', 'order']
    list_filter = ['kind', 'published']
    search_fields = ['code', 'title', 'tag']
    readonly_fields = ['preview']
    change_list_template = 'admin/site_api/weddingcard/change_list.html'

    @admin.display(description='Preview')
    def preview(self, obj):
        img = obj.thumb or obj.image
        return format_html('<img src="{}" style="height:60px;border-radius:4px">', img.url) if img else '-'

    def get_urls(self):
        return [path('bulk/', self.admin_site.admin_view(self.bulk_upload), name='site_api_weddingcard_bulk')] + super().get_urls()

    def bulk_upload(self, request):
        """Many designs in one go: same price and minimum for all, file name as the design number."""
        if not self.has_add_permission(request):
            raise PermissionDenied
        form = BulkCardsForm(request.POST or None, request.FILES or None)
        if request.method == 'POST' and form.is_valid():
            d = form.cleaned_data
            taken = set(WeddingCard.objects.values_list('code', flat=True))
            with transaction.atomic():
                for f in d['images']:
                    code = base = Path(f.name).stem[:26]
                    n = 2
                    while code in taken:
                        code, n = f'{base}-{n}', n + 1
                    taken.add(code)
                    WeddingCard.objects.create(kind=d['kind'], code=code, image=f, price=d['price'], min_qty=d['min_qty'], tag=d['tag'])
            self.message_user(request, f'{len(d["images"])} designs added. Edit titles or prices in the list below.')
            return redirect('admin:site_api_weddingcard_changelist')
        return render(request, 'admin/site_api/weddingcard/bulk.html', {
            **self.admin_site.each_context(request), 'form': form, 'opts': self.model._meta, 'title': 'Upload many designs'})


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ['english', 'published', 'order']
    list_editable = ['published', 'order']


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ['name', 'published', 'order']
    list_editable = ['published', 'order']


@admin.register(Price)
class PriceAdmin(admin.ModelAdmin):
    list_display = ['item', 'price', 'order']
    list_editable = ['price', 'order']


@admin.register(Stat)
class StatAdmin(admin.ModelAdmin):
    list_display = ['__str__', 'order']
    list_editable = ['order']


@admin.register(Step)
class StepAdmin(admin.ModelAdmin):
    list_display = ['title', 'text', 'order']
    list_editable = ['order']


@admin.register(InstagramPost)
class InstagramPostAdmin(admin.ModelAdmin):
    list_display = ['thumb', '__str__', 'posted_at', 'published']
    list_display_links = ['thumb', '__str__']
    list_editable = ['published']
    readonly_fields = ['thumb']

    @admin.display(description='Preview')
    def thumb(self, obj):
        return format_html('<img src="{}" style="height:60px;border-radius:4px">', obj.image.url) if obj.image else '-'


@admin.register(Receipt)
class ReceiptAdmin(admin.ModelAdmin):
    """Read-only list; receipts are created from the Business Manager and downloaded there."""
    list_display = ['__str__', 'order', 'created_at']
    readonly_fields = ['order', 'pdf', 'created_at']

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False  # receipts are permanent records
