const loginschema = {
    "type": "page",
    "style": {
        "backgroundColor": "#f5f5f5",
        "padding": "0 20px"
    },
    "body": {
        "type": "container",
        "style": {
             "display": "flex",
            "justifyContent": "center",
            "alignItems": "center",
            "height": "100vh",
            "width": "100vw"
        },
        "body": [
            {
                "type": "form",
                "title": "",
                "mode": "horizontal",
                "wrapWithPanel": true,
                "style": {
                    "minWidth": "320px"
                },
                "api": {
                    "method": "post",
                    "url": "/api/collections/users/auth-with-password",
                    "messages": {
                        "failed": "Failed!"
                    }
                },
                "horizontal": {
                    "justify": true,
                    "left": 3,
                    "right": 9
                },
                "body": [
                    {
                        "type":"html",
                        "html": "<h3 class='mb-16 font-bold text-2xl'>amis Login</h3>",
                        "style": {
                            "textAlign": "center"
                        }
                    },
                    {
                        "type": "input-text",
                        "name": "identity",
                        "label": "Username",
                        "value": "andre.basse@gmail.com"
                    },
                    {
                        "name": "password",
                        "type": "input-password",
                        "label": "Password",
                        "value": "Hamburg123"
                    },
                     {
                        "type": "container",
                        "body": [
                            {
                                "type": "submit",
                                "level": "primary",
                                "label": "Login"
                            }
                        ],
                        "style": {
                            "display": "flex",
                            "justifyContent": "flex-end"
                        }
                    }
                ],
                "onEvent": {
                    "submitSucc": {
                        "actions": [
                            {
                                "actionType": "custom",
                                "script": "localStorage.setItem('pb_auth', JSON.stringify(event.data.result.data)); window.location.href = './';"
                            }
                        ]
                    }
                }
            }
        ]
    }
};

export default loginschema;