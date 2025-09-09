const fs=require('fs');//file sync
const main_view=fs.readFileSync('./main.html');
const orderList_view=fs.readFileSync('./orderList.html');

const mariadb = require('./database/connect/mariadb');

function main(res){
    console.log('main');

    mariadb.query("SELECT * FROM product", function(err,rows){
        console.log(rows);
    });

    res.writeHead(200, {'Content-Type' : 'text/html'});
    res.write(main_view);
    res.end();
}

function orderList(res){
    console.log('orderList');
    res.writeHead(200, {'Content-Type' : 'text/html'});
    

    mariadb.query("SELECT * FROM orderlist", function(err,rows){
        res.write(orderList_view);

        rows.forEach(element => {
            res.write("<tr>"
                +"<td>" + element.product_id + "</td>"
                +"<td>" + element.order_date + "</td>"
                +"</tr>");
        });
        console.log(rows);

        res.write("</table>");
        res.end();
    });

    
}

function redRacket(res){
    fs.readFile('./img/redRacket.png', function(err, data){
    res.writeHead(200, {'Content-Type' : 'text/html'});
    res.write(data);
    res.end();
   })
}

function blueRacket(res){
    fs.readFile('./img/blueRacket.png', function(err, data){
    res.writeHead(200, {'Content-Type' : 'text/html'});
    res.write(data);
    res.end();
   })
}

function blackRacket(res){
    fs.readFile('./img/blackRacket.png', function(err, data){
    res.writeHead(200, {'Content-Type' : 'text/html'});
    res.write(data);
    res.end();
   })
}

// function name(res){
//     console.log('login');
//     res.writeHead(200, {'Content-Type' : 'text/html'});
//     res.write('JoSeongWon');
//     res.end();
// }

function order(res,productId){
    res.writeHead(200, {'Content-Type' : 'text/html'});

    mariadb.query("INSERT INTO orderlist VALUES ("+productId + ", '" + new Date().toLocaleDateString() + "');",function(err, rows){
        console.log(rows);
    })

    res.write('Order Page');
    res.end();
}

let handle = {};//키 값 쌍으로 저장(딕셔너리라고 생각하면 편함)
handle['/'] = main;
handle['/order']=order;
handle['/orderList.html']=orderList;
// handle['/login'] = login;
// handle['/name'] = name;

//이미지 경로
handle['/img/redRacket.png'] = redRacket;
handle['/img/blueRacket.png'] = blueRacket;
handle['/img/blackRacket.png'] = blackRacket;

exports.handle = handle;
