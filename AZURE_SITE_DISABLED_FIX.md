# 🚨 Azure "Site Disabled (CODE: 403)" Error - Fix Guide

## 🔍 **Problem**
Your GitHub Actions deployment is failing with:
```
Error: Failed to deploy web package to App Service.
Error: Deployment Failed, Error: Failed to deploy web package using OneDeploy to App Service.
Site Disabled (CODE: 403)
```

## ✅ **Solution: Enable Your Azure Web App**

The error indicates your Azure Web App is **disabled** or **stopped**. Follow these steps to fix it:

### **Step 1: Access Azure Portal**
1. Go to [Azure Portal](https://portal.azure.com)
2. Sign in with your Azure account

### **Step 2: Navigate to Your Web App**
1. In the search bar at the top, type: `african-fintech-index-ezbxakeecxcqdufu`
2. Click on your Web App from the results
3. Or navigate: **All resources** → Search for your app name

### **Step 3: Start the Web App**
1. On the **Overview** page of your Web App
2. Look for the **Start** button at the top (if the app is stopped, you'll see a "Start" button)
3. Click **Start**
4. Wait for the status to change to **Running** (this may take 30-60 seconds)

### **Step 4: Verify App Status**
1. Check the **Status** indicator at the top - it should show **Running**
2. Verify the app is enabled:
   - Go to **Configuration** → **General settings**
   - Ensure **Always On** is set to **On** (if available)
   - Check that no settings are blocking the app

### **Step 5: Re-run Deployment**
1. Go back to your GitHub repository
2. Navigate to **Actions** tab
3. Find the failed workflow run
4. Click **Re-run jobs** → **Re-run all jobs**

## 🔧 **Additional Checks**

### **Check 1: App Service Plan Status**
1. In Azure Portal, go to your Web App
2. Click on **App Service plan** (under Settings)
3. Ensure the plan status is **Running**
4. If paused, click **Resume**

### **Check 2: Subscription Status**
1. Go to **Subscriptions** in Azure Portal
2. Check if your subscription is **Active**
3. If there are billing issues, resolve them first

### **Check 3: Resource Group Permissions**
1. Verify you have **Contributor** or **Owner** role on the resource group
2. Check if the resource group itself is not locked or deleted

## 📋 **Prevention: Keep App Always Running**

To prevent this issue in the future:

### **Option 1: Enable Always On**
1. Go to **Configuration** → **General settings**
2. Set **Always On** to **On**
3. Click **Save**

### **Option 2: Configure Auto-Start**
1. Go to **Configuration** → **General settings**
2. Enable **Always On** (if available for your plan)
3. This prevents the app from stopping due to inactivity

### **Option 3: Upgrade App Service Plan**
- Free/Shared plans may stop apps after inactivity
- Consider upgrading to **Basic** or higher tier for always-on capability

## 🚀 **Quick Fix Checklist**

- [ ] Azure Web App is **Started** (Status: Running)
- [ ] App Service Plan is **Active**
- [ ] Azure subscription is **Active**
- [ ] **Always On** is enabled (if available)
- [ ] Re-run GitHub Actions workflow

## 📞 **Still Having Issues?**

If the problem persists after following these steps:

1. **Check Azure Service Health**: Go to Azure Portal → Service Health
2. **Review Activity Log**: Web App → Activity log (check for errors)
3. **Check Logs**: Web App → Log stream (for runtime errors)
4. **Verify Publish Profile**: Ensure the GitHub secret `AZUREAPPSERVICE_PUBLISHPROFILE_5F5035005A744F81879BD819CB24B7D3` is valid

## 🔗 **Useful Links**

- [Azure Web Apps Documentation](https://docs.microsoft.com/en-us/azure/app-service/)
- [Troubleshoot Azure App Service](https://docs.microsoft.com/en-us/azure/app-service/troubleshoot-common-issues)
- [GitHub Actions for Azure](https://github.com/Azure/actions)

---

**Last Updated**: January 2025  
**App Name**: `african-fintech-index-ezbxakeecxcqdufu`  
**App URL**: `https://african-fintech-index-ezbxakeecxcqdufu.westcentralus-01.azurewebsites.net`

