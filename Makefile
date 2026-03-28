.PHONY: build dev lint test test-watch clean install

build:
	npm run build

dev:
	npm run dev

lint:
	npm run lint

test:
	npm test

test-watch:
	npm run test:watch

clean:
	rm -rf dist

install:
	npm install
