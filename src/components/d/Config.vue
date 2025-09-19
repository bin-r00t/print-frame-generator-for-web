<template>
    <div class="config">
        <!-- <pre
            class="m-8 max-w-[800px] bg-white p-4 rounded-lg overflow-hidden"><code class="text-wrap">{{ result }}</code></pre> -->
        <table class="mx-auto w-[600px] bg-gray-200" v-html="result"></table>
    </div>
</template>

<script setup lang="ts">
import './table.normalize.css'
import { pageRender, type TableConfig, type TableData, validateTableConfig } from './tools';
import { ref, unref, watchEffect } from 'vue';

const tableData: TableData = {
    deptName: '投行总部·浙商证券',
    projName: '22宜兴城投非公开发行公司债202111',
    projDesc: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eius at asperiores fugit distinctio aliquid dignissimos voluptas culpa voluptatibus dolores, consectetur cupiditate inventore debitis minima?',
    postTax: '1238442.32',
    crossMoney: '33244.13',
    projIncome: '100000000.00',
    projOutcome: '998424.03',
    tax: '88832.33',
    kernel: '32421',
    pureIncome: '7090894.99',
    basicAward: null,
    cooperateAward: '1000',
    teachAward: '333',
    cooperate2: '999',
    riskAward: '0',
    risAllocThisTime: '0',
    riskAllocRest: '0',
    postAward: '190093',
    postRest: '9999', // 后督奖留存
    postDuration: '5',
    capitalAward: '9999',
    capitalFirst: '888',
    capitalSecond: '888',
    capitalThird: '999',
    allocableTotal: '1000000',
    totalRestThisTime1: '10456.00',
    totalRestThisTime2: '10456.00',
    totalRestThisTime3: '10456.00',
    totalRestThisTime4: '10456.00',
    riskCompensation: '10456.00',
    postAwardRest: '10456.00',
    opinions: [
        {
            id: 'opinion1',
            value: '无异议',
            user: '范静',
            date: '2024-01-02 11:33:00'
        },
        {
            id: 'opinion2',
            value: '奖金已核，无异议',
            user: '郑婷',
            date: '2024-01-02 11:33:00'
        },
        {
            id: 'opinion3',
            value: '收入已确认，奖励请审核',
            user: '石沙琪',
            date: '2024-01-02 11:33:00'
        },
        {
            id: 'opinion4',
            value: '同意',
            user: '周亮',
            date: '2024-01-02 11:33:00'
        },
        {
            id: 'opinion5',
            value: '同意',
            user: '肖江峰',
            date: '2024-01-02 11:33:00'
        },
        {
            id: 'opinion6',
            value: '无异议',
            user: '袁丁',
            date: '2024-01-02 11:33:00'
        },
        {
            id: 'opinion7',
            value: '同意',
            user: '倪虹',
            date: '2024-01-02 11:33:00'
        },
    ]
};

const configs = ref<TableConfig[]>([
    {
        id: 'row001',
        type: 'row',
        children: [
            {
                id: 'row001col001',
                type: 'col',
                dataType: 'text',
                data: '投行项目奖金审批',
                span: 7,
                dataStyle: {
                    style: {
                        color: 'red',
                        textAlign: 'center',
                        fontWeight: '700'
                    }
                }
            }
        ],
    },
    {
        id: 'row002',
        type: 'row',
        children: [
            {
                id: 'row002col001',
                type: 'col',
                dataType: 'head',
                data: '项目名称',
            },
            {
                id: 'row002col002',
                type: 'col',
                dataType: 'text',
                span: 2,
                data: '22宜兴城投非公开发行债'
            },
            {
                id: 'row002col003',
                type: 'col',
                dataType: 'head',
                span: 2,
                data: '部门',
            },
            {
                id: 'row002col004',
                type: 'col',
                dataType: 'custom',
                span: 2,
                data: 'deptName'
            }
        ]
    },
    {
        id: 'row003',
        type: 'row',
        children: [
            {
                id: 'row003001',
                type: 'col',
                dataType: 'head',
                data: '项目基本情况'
            },
            {
                id: 'row003002',
                type: 'col',
                dataType: 'text',
                span: 6,
                data: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nihil aperiam harum ut dolorum neque quis quos sit et velit! Consequuntur ipsa totam eligendie earum.'
            }
        ]
    },
    {
        id: 'row004',
        type: 'row',
        children: [
            {
                id: 'row004col001',
                type: 'col',
                dataType: 'head',
                data: '增值税税后收入(元)'
            },
            {
                id: 'row004col002',
                type: 'col',
                dataType: 'text',
                span: 2,
                data: '1299334.00'
            },
            {
                id: 'row004col003',
                type: 'col',
                dataType: 'head',
                data: '交叉销售收入(元)'
            },
            {
                id: 'row004col004',
                type: 'col',
                dataType: 'text',
                span: 3,
                data: '88334.00'
            },
        ]
    },
    {
        id: 'row005',
        type: 'row',
        children: [
            { id: 'row005col001', type: 'col', dataType: 'head', data: '项目业务收入(元)' },
            { id: 'row005col002', type: 'col', dataType: 'custom', data: 'projIncome' },
            {
                id: 'row005col003', type: 'col', dataType: 'head', data: '项目业务支出(元)'
            },
            {
                id: 'row005col004', type: 'col',
                dataType: 'nested',
                span: 1,
                dataStyle: {
                    style: {
                        padding: '0',
                        border: 'none'
                    }
                },
                children: [
                    {
                        id: 'nested-row1',
                        type: 'row',
                        children: [
                            { id: 'tax-label', type: 'col', dataType: 'head', data: '税金(元)' },
                            { id: 'tax-value', type: 'col', dataType: 'custom', span: 1, data: 'tax' }
                        ]
                    },
                    {
                        id: 'nested-row2',
                        type: 'row',
                        children: [
                            { id: 'kernel-label', type: 'col', dataType: 'head', data: '内核津贴(元)' },
                            { id: 'kernel-value', type: 'col', dataType: 'custom', span: 1, data: 'kernel' }
                        ]
                    },

                ]
            },
            {
                id: 'row005col005', type: 'col', dataType: 'head', data: '项目净收入(元)'
            },
            {
                id: 'row005col006', type: 'col', dataType: 'text', data: '90842'
            },
        ]
    },
    {
        id: 'row006',
        type: 'row',
        children: [
            {
                id: 'row006col002',
                type: 'col',
                dataType: 'head',
                data: '风险补偿金（元）'
            },
            {
                id: 'row006col002',
                type: 'col',
                dataType: 'nested',
                span: 6,
                dataStyle: {
                    style: {
                        padding: '0',
                        border: 'none'
                    }
                },
                children: [
                    {
                        id: 'nested-row1',
                        type: 'row',
                        children: [
                            { id: 'pure-value', type: 'col', dataType: 'text', span: 6, data: '1083044' },
                        ]
                    },
                    {
                        id: 'nested-row2',
                        type: 'row',
                        children: [
                            { id: 'kernel-label', type: 'col', dataType: 'head', data: '本次可分配(元)' },
                            { id: 'kernel-value', type: 'col', dataType: 'text', span: 2, data: '200000' },
                            { id: 'save-label', type: 'col', dataType: 'head', data: '留存(元)' },
                            { id: 'save-value', type: 'col', dataType: 'text', span: 2, data: '0' }
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 'row0010',
        type: 'row',
        children: [
            {
                id: 'row0010col001',
                type: 'col',
                dataType: 'text',
                dataStyle: {
                    style: {
                        textAlign: 'center',
                        fontWeight: 'bold'
                    }
                },
                span: 7,
                data: '尾部'
            }
        ]
    }
])

const result = ref<string>('')

watchEffect(() => {
    if (validateTableConfig(unref(configs))) {
        const _html = pageRender(unref(configs), {
            data: tableData,
            printOptimized: true
        })
        result.value = _html
    } else {
        result.value = '<div class="error">表格配置验证失败，请检查配置</div>'
    }
})
</script>

<style>
@media print {
    @page {
        margin: 12pt;
        size: landscape;
    }

    body {
        margin: 0;
        padding: 0;
    }

    .config {
        width: 100vw !important;
        margin: 0 !important;
        padding: 0 !important;
    }

    table {
        width: 100vw !important;
        max-width: none !important;
        table-layout: fixed !important;
        border-collapse: collapse !important;
    }

    th,
    td {
        page-break-inside: avoid !important;
        word-wrap: break-word !important;
        overflow-wrap: break-word !important;
        border: 1px solid #000 !important;
    }

    * {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
    }
}
</style>