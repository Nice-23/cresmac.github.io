from rembg import remove
from PIL import Image

# Chemins des fichiers
input_path = './cresmac_logo.png'
output_path = './cresmao-logo-transparent.png'

# Ouvrir l'image
image = Image.open(input_path)

# Supprimer l'arrière-plan
output = remove(image)

# Enregistrer le résultat
output.save(output_path)

print("Arrière-plan supprimé avec succès !")
