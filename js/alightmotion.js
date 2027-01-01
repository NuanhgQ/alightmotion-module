// Unlocks Alight Motion Pro client-side benefits on getAccountStatusAndLicenses response.
(function () {
  try {
    var original = null;
    try {
      original = JSON.parse($response.body);
    } catch (e) {
      original = null;
    }

    var accountCreatedMillis =
      original && original.result && original.result.accountCreatedMillis !== undefined
        ? original.result.accountCreatedMillis
        : null;

    var response = {
      result: {
        result: "success",
        msTime: Date.now(),
        accountCreatedMillis: accountCreatedMillis,
        licenses: [
          {
            benefits: [
              "RemoveWatermark",
              "MemberEffects",
              "ProjectPackageSharing",
              "FutureMemberFeatures",
              "AdvancedEasing",
              "CameraObjects",
              "LayerParenting",
              "CloudStorageLowTier"
            ],
            type: "subscription",
            store: "apple_app_store",
            autoRenewing: true,
            orderNumber: "300001752007005",
            productId: "alightcreative.motion.1y_t60_1w",
            period: "1y",
            label: null,
            details: null,
            expires: 4076146142000,
            valid: true,
            linkStatus: "linked-current"
          }
        ],
        warnings: []
      }
    };

    $done({ body: JSON.stringify(response) });
  } catch (e) {
    $done({});
  }
})();
