from flask import Flask, render_template

app = Flask(__name__, template_folder='public')

# Define la ruta para la página principal
@app.route('/')
def home():
    return render_template('home.html')

# Define la ruta para la página 'Te asesoro'
@app.route('/te-asesoro')
def business():
    return render_template('business.html')

# Define la ruta para la página 'Metamorfosis'
@app.route('/metamorfosis')
def metamorphosis():
    return render_template('metamorfosis.html')

# Define la ruta para la página de 'Cotización'
@app.route('/cotizacion')
def quote():
    return render_template('cotizacion.html')

# Función para Cloud Functions
def webApp(request):
    with app.test_request_context(request.path, method=request.method, data=request.get_data(), headers=request.headers):
        app.preprocess_request()
        response = app.full_dispatch_request()
        return response.get_data(), response.status_code, response.headers