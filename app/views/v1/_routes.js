const govukPrototypeKit = require('govuk-prototype-kit')

const router = govukPrototypeKit.requests.setupRouter()

router.use(function (req, res, next) {
    res.locals['serviceName'] = 'Comply with UK REACH'
    next()
})



router.post('/update-registration', function(req, res) {
    // set up the data
    req.session.data['testingProposal'] = ''
    req.session.data['echaDecisions'] = ''
    req.session.data['paymentRef'] = ''
    req.session.data['companySize'] = ''
    req.session.data['updateRef'] = ''

    res.redirect( './upload-update-dossier' );
});

router.post('/upload-update-dossier', function(req, res) {
    res.redirect( './testing-prop' );
});

router.post('/testing-prop', function(req, res) {
    res.redirect( './echa-decisions' );
});

router.post('/echa-decisions', function(req, res) {
    res.redirect( './update-reason' );
});

router.post('/update-reason', function(req, res) {
    var answer = req.session.data['updateReason']
    if (answer == "Yes" ){
        res.redirect( './fee-charged' )
    } else {
        res.redirect( './upload-update-dossier' );
    }
});

router.post('/fee-charged', function(req, res) {
    res.redirect( './payment-ref' );
});

router.post('/payment-ref', function(req, res) {
    res.redirect( './company-size' );
});

router.post('/company-size', function(req, res) {
    res.redirect( './update-ref' );
});

router.post('/update-ref', function(req, res) {
    res.redirect( './check-answers-update' );
});

router.post('/check-answers-update', function(req, res) {
    res.redirect( './confirmation-update' );
});


module.exports = router
