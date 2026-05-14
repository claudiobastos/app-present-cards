.PHONY: install dev build lint preview

install:
	npm install

dev:
	npm run dev -- --host 0.0.0.0

build:
	npm run build

lint:
	npm run lint

preview:
	npm run preview -- --host 0.0.0.0
