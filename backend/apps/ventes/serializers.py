from rest_framework import serializers
from .models import Vente, LigneVente


class LigneVenteSerializer(serializers.ModelSerializer):
    medicament_nom = serializers.CharField(source='medicament.nom', read_only=True)

    class Meta:
        model = LigneVente
        fields = ['id', 'medicament', 'medicament_nom', 'quantite', 'prix_unitaire', 'sous_total']
        read_only_fields = ['sous_total']
        extra_kwargs = {
            'prix_unitaire': {'required': False}
        }


class VenteSerializer(serializers.ModelSerializer):
    lignes = LigneVenteSerializer(many=True)

    class Meta:
        model = Vente
        fields = ['id', 'reference', 'date_vente', 'total_ttc', 'statut', 'notes', 'lignes']
        read_only_fields = ['reference', 'date_vente', 'total_ttc']

    def validate_lignes(self, lignes):
        if not lignes:
            raise serializers.ValidationError("Une vente doit contenir au moins un article.")
        return lignes

    def create(self, validated_data):
        lignes_data = validated_data.pop('lignes')
        vente = Vente.objects.create(**validated_data)
        total = 0

        for ligne_data in lignes_data:
            medicament = ligne_data['medicament']
            quantite = ligne_data['quantite']

            if medicament.stock_actuel < quantite:
                vente.delete()
                raise serializers.ValidationError(
                    f"Stock insuffisant pour {medicament.nom}. "
                    f"Disponible: {medicament.stock_actuel}, demandé: {quantite}"
                )

            ligne_data['prix_unitaire'] = medicament.prix_vente
            ligne = LigneVente.objects.create(vente=vente, **ligne_data)

            medicament.stock_actuel -= quantite
            medicament.save()

            total += ligne.sous_total

        vente.total_ttc = total
        vente.save()
        return vente