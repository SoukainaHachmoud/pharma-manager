from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from drf_spectacular.utils import extend_schema, extend_schema_view
from .models import Medicament
from .serializers import MedicamentSerializer
from django.db import models

@extend_schema_view(
    list=extend_schema(summary='Lister tous les médicaments actifs', tags=['Médicaments']),
    create=extend_schema(summary='Créer un médicament', tags=['Médicaments']),
    retrieve=extend_schema(summary='Détail d\'un médicament', tags=['Médicaments']),
    update=extend_schema(summary='Modifier un médicament', tags=['Médicaments']),
    partial_update=extend_schema(summary='Modifier partiellement', tags=['Médicaments']),
    destroy=extend_schema(summary='Désactiver un médicament (soft delete)', tags=['Médicaments']),
)
class MedicamentViewSet(viewsets.ModelViewSet):
    serializer_class = MedicamentSerializer

    def get_queryset(self):
        queryset = Medicament.objects.filter(est_actif=True).select_related('categorie')
        search = self.request.query_params.get('search')
        categorie = self.request.query_params.get('categorie')
        if search:
            queryset = queryset.filter(nom__icontains=search)
        if categorie:
            queryset = queryset.filter(categorie_id=categorie)
        return queryset

    def perform_destroy(self, instance):
        instance.est_actif = False
        instance.save()

    @extend_schema(summary='Médicaments en alerte de stock', tags=['Médicaments'])
    @action(detail=False, methods=['get'], url_path='alertes')
    def alertes(self, request):
        medicaments = Medicament.objects.filter(
            est_actif=True,
            stock_actuel__lte=models.F('stock_minimum')
        )
        serializer = self.get_serializer(medicaments, many=True)
        return Response(serializer.data)