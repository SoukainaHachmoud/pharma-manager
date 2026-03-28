from rest_framework import serializers
from .models import Medicament


class MedicamentSerializer(serializers.ModelSerializer):
    est_en_alerte = serializers.ReadOnlyField()
    categorie_nom = serializers.CharField(source='categorie.nom', read_only=True)

    class Meta:
        model = Medicament
        fields = '__all__'

    def validate_prix_vente(self, value):
        prix_achat = self.initial_data.get('prix_achat')
        if prix_achat and float(value) < float(prix_achat):
            raise serializers.ValidationError(
                "Le prix de vente ne peut pas être inférieur au prix d'achat."
            )
        return value

    def validate_stock_minimum(self, value):
        if value < 0:
            raise serializers.ValidationError("Le stock minimum doit être positif.")
        return value