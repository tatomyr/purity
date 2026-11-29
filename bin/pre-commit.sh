#!/bin/sh

bash bin/debts.sh

# Warn only, so a commit without a version bump still goes through
bash bin/check-versions.sh || true
