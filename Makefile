install:
	npm install

test:
	npm test

test-coverage:
	npm run test:coverage

lint:
	npx eslint .

.PHONY: install test test-coverage lint
