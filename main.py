
#!/usr/bin/env python3
"""Calculadora aritmética simple.

Soporta: suma, resta, multiplicación, división, potencia y módulo.
Interfaz por línea de comandos en español.
"""

def sumar(a, b):
	return a + b

def restar(a, b):
	return a - b

def multiplicar(a, b):
	return a * b

def dividir(a, b):
	if b == 0:
		raise ZeroDivisionError("División por cero")
	return a / b

def potencia(a, b):
	return a ** b

def modulo(a, b):
	if b == 0:
		raise ZeroDivisionError("Módulo por cero")
	return a % b

def pedir_numero(prompt):
	while True:
		try:
			return float(input(prompt))
		except ValueError:
			print("Entrada inválida. Introduce un número.")

def menu():
	print("\nCalculadora aritmética")
	print("1) Sumar")
	print("2) Restar")
	print("3) Multiplicar")
	print("4) Dividir")
	print("5) Potencia")
	print("6) Módulo")
	print("0) Salir")

def main():
	while True:
		menu()
		opcion = input("Elige una opción: ").strip()
		if opcion == '0':
			print("Saliendo...")
			break
		if opcion not in {'1','2','3','4','5','6'}:
			print("Opción no válida.")
			continue

		a = pedir_numero("Introduce el primer número: ")
		b = pedir_numero("Introduce el segundo número: ")

		try:
			if opcion == '1':
				r = sumar(a, b)
			elif opcion == '2':
				r = restar(a, b)
			elif opcion == '3':
				r = multiplicar(a, b)
			elif opcion == '4':
				r = dividir(a, b)
			elif opcion == '5':
				r = potencia(a, b)
			elif opcion == '6':
				r = modulo(a, b)
			print(f"Resultado: {r}")
		except ZeroDivisionError as e:
			print(f"Error: {e}")

if __name__ == '__main__':
	main()
