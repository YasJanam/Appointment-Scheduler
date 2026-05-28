@echo off
echo Applying migrations...
python manage.py makemigrations event
python manage.py makemigrations accounts
python manage.py migrate