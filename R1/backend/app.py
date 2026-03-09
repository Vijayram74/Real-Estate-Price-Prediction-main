from flask import Flask, request, jsonify
import pickle
import pandas as pd

# Load model and scaler
with open('model.pkl', 'rb') as model_file:
    model = pickle.load(model_file)

with open('scaler.pkl', 'rb') as scaler_file:
    scaler = pickle.load(scaler_file)

app = Flask(__name__)

@app.route('/predict', methods=['POST'])
def predict():
    try:
        # Parse incoming JSON data
        data = request.get_json()
        input_data = pd.DataFrame([data])

        # Scale numerical features
        numerical_columns = ['size', 'num_rooms', 'age']
        input_data[numerical_columns] = scaler.transform(input_data[numerical_columns])

        # Make prediction
        prediction = model.predict(input_data)[0]
        return jsonify({'predicted_price': prediction})

    except Exception as e:
        return jsonify({'error': str(e)})

if __name__ == '__main__':
    app.run(debug=True)
