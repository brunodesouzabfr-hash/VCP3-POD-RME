import argparse
import os
from .store import Store, ROLES

def main():
    os.umask(0o077)
    parser=argparse.ArgumentParser(description="Diário privado VCP3")
    parser.add_argument("--db",required=True)
    sub=parser.add_subparsers(dest="cmd",required=True)
    issue=sub.add_parser("issue")
    issue.add_argument("login")
    issue.add_argument("role",choices=ROLES)
    issue.add_argument("--hours",type=int,default=12,choices=range(1,721),metavar="1..720")
    sub.add_parser("revoke").add_argument("login")
    sub.add_parser("backup").add_argument("target")
    sub.add_parser("serve").add_argument("--port",type=int,default=8877)
    arg=parser.parse_args()
    if arg.cmd!="issue" and not os.path.isfile(arg.db):
        parser.error("A base ainda não existe. Confira o volume e o caminho.")
    store=Store(arg.db)
    if arg.cmd=="issue":
        print(store.issue(arg.login,arg.role,arg.hours))
    elif arg.cmd=="revoke":
        store.revoke(arg.login)
    elif arg.cmd=="backup":
        store.backup(arg.target)
    else:
        import uvicorn
        from .server import make_app
        uvicorn.run(make_app(store),host="127.0.0.1",port=arg.port,access_log=False,proxy_headers=False)

if __name__=="__main__":
    main()
