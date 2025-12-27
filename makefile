# Variables
BASE_IMAGE_NAME := unyfers-bookings
VERSION := 1.0.0

# Environment-specific variables
STAGING_ENV_FILE := .env.staging
PROD_ENV_FILE := .env.production
STAGING_REPO_PROJECT_ID := unyfers-staging
PROD_REPO_PROJECT_ID := unyfers

.PHONY: build_staging build_prod clean

build_staging: ENV = staging
build_staging: ENV_FILE = $(STAGING_ENV_FILE)
build_staging: REPO_PROJECT_ID = $(STAGING_REPO_PROJECT_ID)
build_staging: set_image_name build

build_prod: ENV = production
build_prod: ENV_FILE = $(PROD_ENV_FILE)
build_prod: REPO_PROJECT_ID = $(PROD_REPO_PROJECT_ID)
build_prod: set_image_name build

# Common IMAGE_NAME_WITH_TAG definition
define set_image_name
$(eval IMAGE_NAME_WITH_TAG = asia-south1-docker.pkg.dev/$(REPO_PROJECT_ID)/unyfers-bookings/$(BASE_IMAGE_NAME):$(ENV)-$(VERSION))
endef

set_image_name:
	$(call set_image_name)

build: check-files
	@echo "Building $(IMAGE_NAME_WITH_TAG)"
	@echo "Building $(BASE_IMAGE_NAME) for $(ENV) environment, version $(VERSION)"
	docker build --platform linux/amd64 \
		--build-arg VERSION=$(VERSION) \
		--build-arg ENV_FILE=$(ENV_FILE) \
		-t $(IMAGE_NAME_WITH_TAG) \
		.

check-files:
	@echo "Checking if files exist"
	@test -f $(ENV_FILE) || (echo "Error: $(ENV_FILE) not found" && exit 1)

push_staging: build_staging
	@echo "Pushing $(BASE_IMAGE_NAME) for $(ENV) environment, version $(VERSION)"
	@gcloud config set project $(STAGING_REPO_PROJECT_ID)
	@gcloud auth configure-docker asia-south1-docker.pkg.dev
	@docker push $(IMAGE_NAME_WITH_TAG)

push_prod: build_prod
	@echo "Pushing $(BASE_IMAGE_NAME) for $(ENV) environment, version $(VERSION)"
	@gcloud config set project $(PROD_REPO_PROJECT_ID)
	@gcloud auth configure-docker asia-south1-docker.pkg.dev
	@docker push $(IMAGE_NAME_WITH_TAG)