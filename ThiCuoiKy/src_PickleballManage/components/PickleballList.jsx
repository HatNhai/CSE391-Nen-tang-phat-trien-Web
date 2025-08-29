import React, { useEffect, useState } from 'react';
import PickleballItem from './PickleballItem';

import '../App.css';

export default function PickleballList({pickleballs}) {

  return (
    <table className="table table-striped table-hover">
      <thead className="table-primary">
        <tr>
            <th>ID</th>
            <th>Tên sản phẩm</th>
            <th>Danh mục</th>
            <th>Giá</th>
            <th>Tồn kho</th>
            <th>Mô tả</th>
            <th>Thao tác</th>
        </tr>
      </thead>
      <tbody>
        {pickleballs.map(p => (
          <PickleballItem
            key={p.id}
            pickleball={p}
          />
        ))}
      </tbody>
    </table>
  );
}
