# UTF-8 Encoding Fix - Deployment Guide

## 🚀 Quick Deployment Steps

### 1. Pre-Deployment Checklist
- [ ] Backup production database
- [ ] Test in staging environment
- [ ] Verify all configuration files are updated
- [ ] Prepare rollback plan

### 2. Database Migration
```bash
# Connect to your MySQL database
mysql -u legalofe_lofe -p legalofe_sails

# Run the migration script
source scripts/fix-utf8-encoding.sql
```

### 3. Application Deployment
```bash
# Stop the application
pm2 stop legalofe

# Update configuration files (already done)
# Restart the application
pm2 start legalofe

# Check application status
pm2 status
```

### 4. Verification
```bash
# Run the test script
node scripts/test-utf8-support.js

# Check application logs
pm2 logs legalofe
```

### 5. Post-Deployment Testing
- [ ] Test user registration with accented names
- [ ] Test search functionality with accented characters
- [ ] Verify data display in all relevant pages
- [ ] Check email functionality with accented characters

## 🔧 Configuration Files Updated

1. `config/datastores.js` - Added UTF-8 configuration
2. `config/local.js` - Updated connection URL and settings
3. `config/env/production.js` - Added production UTF-8 settings

## 📁 New Files Created

1. `scripts/fix-utf8-encoding.sql` - Database migration script
2. `scripts/test-utf8-support.js` - UTF-8 testing script
3. `UTF8_ENCODING_FIX_REPORT.md` - Detailed technical report

## ⚠️ Important Notes

- The migration script is safe and non-destructive
- All existing data will be preserved
- The changes are backward compatible
- Monitor application performance after deployment

## 🆘 Rollback Plan

If issues occur:
1. Restore database from backup
2. Revert configuration files
3. Restart application
4. Contact support team

## 📞 Support

For any issues during deployment:
1. Check application logs: `pm2 logs legalofe`
2. Verify database connection: `mysql -u legalofe_lofe -p`
3. Test UTF-8 support: `node scripts/test-utf8-support.js`
