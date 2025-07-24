const schema = {
    type: "app",
    brandName: "App",
    logo: "/public/logo.png",
    api: '/pages/site.json',
    header: {
        "type": "flex",
        "justify": "flex-end",
        "className": "w-full",
        "items": [
            {
                "type": "action",
                "body": {
                    "type": "avatar",
                    "icon": "fa fa-user",
                    "size": "small",
                },
                "actionType": "dialog",
                "dialog": {
                    "title": "Einstellungen für",
                    "body": [
                        {
                            "type": "tpl",
                            "tpl": "${ls:pb_auth.record.email}",
                        },
                        {
                            "label": "Logout",
                            "type": "button",
                            "onClick": "localStorage.removeItem('pb_auth'); window.location.href = './';"
                        }
                    ],
                    "actions":[]
                }
            }
        ]
    }
};

export default schema;