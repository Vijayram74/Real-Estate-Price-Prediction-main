import requests
from bs4 import BeautifulSoup
import pandas as pd

# Example URL (adjust to actual URL)
url = "https://www.magicbricks.com/owner-property-for-sale-in-mumbai-pppfs"

# Send request to the page
response = requests.get(url)
soup = BeautifulSoup(response.text, 'html.parser')

# Extract property details
properties = []
for listing in soup.find_all('div', class_='m-srp-card__container'):
    try:
        title = listing.find('h2', class_='m-srp-card__title').text.strip()
        location = listing.find('div', class_='m-srp-card__title__loc').text.strip()
        price = listing.find('div', class_='m-srp-card__price').text.strip()
        details = listing.find('div', class_='m-srp-card__summary__info').text.strip()
        properties.append({'Title': title, 'Location': location, 'Price': price, 'Details': details})
    except AttributeError:
        continue

# Save the data to CSV
df = pd.DataFrame(properties)
df.to_csv('magicbricks_properties.csv', index=False)
print("Data collected and saved as 'magicbricks_properties.csv'.")
