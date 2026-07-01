<script>
import TestCaseList from './TestCaseList.vue'

export default {
  name: 'TestPlanEdit',
  components: {
    TestCaseList,
  },
  props: {
    selectedCaseIds: {
      type: Array,
      default: () => [],
    },
  },
  emits: ['casePickerClosed', 'caseSelected'],
  data() {
    return {
      drawerVisible: true,
    }
  },
  created() {},
  mounted() {},
  methods: {
    handleCaseSelected(cases) {
      this.$emit('caseSelected', cases)
      this.drawerVisible = false
    },
  },
}
</script>

<template>
  <el-drawer
    v-model="drawerVisible"
    title="选取测试用例"
    class="test-case-picker-drawer"
    size="960"
    @closed="$emit('casePickerClosed')"
  >
    <TestCaseList :picker-mode="true" :selected-case-ids="selectedCaseIds" @case-selected="handleCaseSelected" />
  </el-drawer>
</template>

<style lang="less" scoped>
.test-case-picker-drawer {
  .test-case-list-page {
    padding: 0 10px;
  }
}
</style>

<style lang="less">
.test-case-picker-drawer {
  .el-drawer__header {
    margin-bottom: 10px;
  }

  .test-case-list-page {
    padding: unset !important;
    margin: unset !important;
  }
}
</style>
