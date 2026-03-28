from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from drf_spectacular.utils import extend_schema, extend_schema_view
from .models import Vente, LigneVente
from .serializers import VenteSerializer


@extend_schema_view(
    list=extend_schema(summary='Historique des ventes', tags=['Ventes']),
    create=extend_schema(summary='Enregistrer une vente', tags=['Ventes']),
    retrieve=extend_schema(summary='Détail d\'une vente', tags=['Ventes']),
)
class VenteViewSet(viewsets.ModelViewSet):
    serializer_class = VenteSerializer
    http_method_names = ['get', 'post']

    def get_queryset(self):
        return Vente.objects.prefetch_related('lignes__medicament').order_by('-date_vente')

    @extend_schema(summary='Annuler une vente', tags=['Ventes'])
    @action(detail=True, methods=['post'], url_path='annuler')
    def annuler(self, request, pk=None):
        vente = self.get_object()
        if vente.statut == 'annulee':
            return Response({'detail': 'Cette vente est déjà annulée.'}, status=status.HTTP_400_BAD_REQUEST)

        for ligne in vente.lignes.all():
            ligne.medicament.stock_actuel += ligne.quantite
            ligne.medicament.save()

        vente.statut = 'annulee'
        vente.save()
        return Response({'detail': 'Vente annulée avec succès.'})